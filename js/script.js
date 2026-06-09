// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });
}

// ===== ORDER PAGE =====
const prices = {
    classic: 350, zinger: 450, cheese: 550,
    fries: 200, nuggets: 300, drink: 100
};

const qty = {
    classic: 0, zinger: 0, cheese: 0,
    fries: 0, nuggets: 0, drink: 0
};

function changeQty(item, change) {
    qty[item] = Math.max(0, qty[item] + change);
    const el = document.getElementById(item);
    if (el) el.textContent = qty[item];
    updateTotal();
}

function updateTotal() {
    let total = 0;
    for (let item in qty) total += qty[item] * prices[item];
    const el = document.getElementById('total-price');
    if (el) el.textContent = 'Rs. ' + total;
}

function placeOrder() {
    const name = document.getElementById('name')?.value.trim();
    const phone = document.getElementById('phone')?.value.trim();
    const address = document.getElementById('address')?.value.trim();
    const msg = document.getElementById('order-msg');

    if (!name || !phone || !address) {
        msg.style.color = '#c0392b';
        msg.textContent = '⚠️ Please fill all fields!';
        return;
    }

    let hasItem = Object.values(qty).some(q => q > 0);
    if (!hasItem) {
        msg.style.color = '#c0392b';
        msg.textContent = '⚠️ Please select at least one item!';
        return;
    }

    msg.style.color = '#2ecc71';
    msg.textContent = `✅ Order confirmed! ${name}, your order will arrive in 30 minutes. 🚀`;

    for (let item in qty) {
        qty[item] = 0;
        const el = document.getElementById(item);
        if (el) el.textContent = '0';
    }
    updateTotal();
    document.getElementById('name').value = '';
    document.getElementById('phone').value = '';
    document.getElementById('address').value = '';
}

// ===== CONTACT PAGE =====
function sendMessage() {
    const name = document.getElementById('c-name')?.value.trim();
    const email = document.getElementById('c-email')?.value.trim();
    const subject = document.getElementById('c-subject')?.value.trim();
    const message = document.getElementById('c-message')?.value.trim();
    const msg = document.getElementById('contact-msg');

    if (!name || !email || !subject || !message) {
        msg.style.color = '#c0392b';
        msg.textContent = '⚠️ Please fill all fields!';
        return;
    }

    msg.style.color = '#2ecc71';
    msg.textContent = `✅ Message sent! We'll get back to you soon, ${name}. 😊`;

    document.getElementById('c-name').value = '';
    document.getElementById('c-email').value = '';
    document.getElementById('c-subject').value = '';
    document.getElementById('c-message').value = '';
}