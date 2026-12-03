// Small interactions shared by every WanderWay page.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {
  menuButton.addEventListener("click", function () {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navigation.classList.toggle("open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      navigation.classList.remove("open");
    });
  });
}

const backToTopButton = document.querySelector(".back-to-top");

if (backToTopButton) {
  window.addEventListener("scroll", function () {
    backToTopButton.classList.toggle("visible", window.scrollY > 400);
  });

  backToTopButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const destinationField = document.querySelector("#destination");
  const successMessage = document.querySelector("#form-success");
  const requestedDestination = new URLSearchParams(window.location.search).get("destination");

  if (requestedDestination && destinationField) {
    const matchingOption = Array.from(destinationField.options).find(function (option) {
      return option.value.toLowerCase() === requestedDestination.toLowerCase() ||
        option.textContent.toLowerCase() === requestedDestination.toLowerCase();
    });

    if (matchingOption) {
      destinationField.value = matchingOption.value;
    }
  }

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    successMessage.textContent = "";

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    successMessage.textContent = "Thanks for your note! We’ll be in touch soon.";
    contactForm.reset();
  });
}

const authForms = document.querySelectorAll(".auth-form");
const authStatus = document.querySelector("#auth-status");

if (authForms.length && authStatus) {
  document.querySelectorAll(".password-toggle").forEach(function (toggle) {
    toggle.addEventListener("click", function () {
      const passwordField = document.querySelector("#" + toggle.dataset.passwordToggle);
      const showPassword = passwordField.type === "password";
      passwordField.type = showPassword ? "text" : "password";
      toggle.textContent = showPassword ? "Hide" : "Show";
      toggle.setAttribute("aria-label", showPassword ? "Hide password" : "Show password");
    });
  });

  const registerPassword = document.querySelector("#register-password");
  const confirmationField = document.querySelector("#confirm-password");
  const checkPasswordMatch = function () {
    if (confirmationField.value && confirmationField.value !== registerPassword.value) {
      confirmationField.setCustomValidity("Passwords do not match.");
    } else {
      confirmationField.setCustomValidity("");
    }
  };

  if (registerPassword && confirmationField) {
    registerPassword.addEventListener("input", checkPasswordMatch);
    confirmationField.addEventListener("input", checkPasswordMatch);
  }

  authForms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      authStatus.textContent = "";

      if (form.id === "register-form") {
        checkPasswordMatch();
      }

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      authStatus.textContent = form.id === "register-form"
        ? "Your details look valid, but account creation is not connected yet. No information was sent or saved."
        : "Your details look valid, but sign-in is not connected yet. No information was sent or saved.";

      form.reset();
      form.querySelectorAll(".password-toggle").forEach(function (toggle) {
        toggle.textContent = "Show";
        toggle.setAttribute("aria-label", "Show password");
      });
    });
  });
}
