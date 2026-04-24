// Portfolio interactions: navigation, scroll reveals, and form validation.

document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const viewCertificateBtn = document.getElementById("viewCertificateBtn");
  const certificateImage = document.getElementById("certificateImage");
  const revealElements = document.querySelectorAll(".reveal");

  // Mobile navigation toggle.
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.addEventListener("click", (event) => {
      if (event.target.matches("a")) {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Fade-in sections when they enter the viewport.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealElements.forEach((element) => observer.observe(element));

  // Auto-pick uploaded certificate file from common image formats.
  async function pickCertificatePath() {
    const candidates = [
      "./images/certificate.jpg",
      "./images/certificate.jpeg",
      "./images/certificate.png",
      "./images/certificate.webp",
      "./images/certificate.svg"
    ];

    async function fileExists(path) {
      return new Promise((resolve) => {
        const testImage = new Image();
        testImage.onload = () => resolve(true);
        testImage.onerror = () => resolve(false);
        testImage.src = `${path}?v=${Date.now()}`;
      });
    }

    for (const path of candidates) {
      if (await fileExists(path)) {
        if (certificateImage) {
          certificateImage.src = path;
        }
        if (viewCertificateBtn) {
          viewCertificateBtn.href = path;
        }
        break;
      }
    }
  }

  pickCertificatePath();

  function showError(inputId, message) {
    const errorElement = document.getElementById(`${inputId}Error`);
    if (errorElement) {
      errorElement.textContent = message;
    }
  }

  function clearErrors() {
    ["name", "email", "message"].forEach((field) => showError(field, ""));
    if (formStatus) {
      formStatus.textContent = "";
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Contact form validation and submission feedback.
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      clearErrors();

      const name = document.getElementById("name");
      const email = document.getElementById("email");
      const message = document.getElementById("message");

      let valid = true;

      if (!name.value.trim()) {
        showError("name", "Name is required.");
        valid = false;
      }

      if (!email.value.trim()) {
        showError("email", "Email is required.");
        valid = false;
      } else if (!isValidEmail(email.value.trim())) {
        showError("email", "Please enter a valid email address.");
        valid = false;
      }

      if (!message.value.trim()) {
        showError("message", "Message is required.");
        valid = false;
      }

      if (!valid) {
        return;
      }

      contactForm.reset();

      if (formStatus) {
        formStatus.textContent = "Thank you for reaching out. Your message has been sent successfully.";
      }

      window.alert("Message sent successfully!");
    });
  }
});