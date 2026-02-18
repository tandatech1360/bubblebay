document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusEl.textContent = "Sending...";

  const data = new FormData(form);

  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: data,
      headers: { "Accept": "application/json" }
    });

    if (res.ok) {
      statusEl.textContent = "Message sent! We'll contact you soon.";
      form.reset();
    } else {
      statusEl.textContent = "Something went wrong. Please WhatsApp us.";
    }

  } catch (err) {
    statusEl.textContent = "Network error. Please try again.";
  }
});