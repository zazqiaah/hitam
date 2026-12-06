const darkModeButton = document.getElementById("darkModeButton");
darkModeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        darkModeButton.textContent = "☀️ Light Mode";
    } else {
        darkModeButton.textContent = "🌙 Dark Mode";
    }
});
const contactForm = document.getElementById("contactForm");
const confirmationMessage = document.getElementById("confirmationMessage");
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const nama = document.getElementById("nama").value;
    confirmationMessage.textContent =
        "Halo " + nama + ", pesan Anda berhasil terkirim!";
    confirmationMessage.style.display = "block";
    contactForm.reset();
});
const navigationLinks = document.querySelectorAll("nav a");
navigationLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
        const targetId = link.getAttribute("href");
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            event.preventDefault();
            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});
