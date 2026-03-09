// 1. GET NAME FROM URL (Example: ?name=guddu)
const params = new URLSearchParams(window.location.search);
const nameInLink = params.get('name');
if (nameInLink) {
    document.getElementById('bday-name').innerText = "Happy Birthday, " + nameInLink + "!";
}

// 2. CELEBRATION FUNCTION
function startCelebration() {
    // Play Music
    document.getElementById('music').play();

    // Create Floating Hearts
    for (let i = 0; i < 30; i++) {
        setTimeout(createHeart, i * 150);
    }
    
    alert("Have an amazing day! 🎉");
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerText = "❤️"; // You can change this to 🎈 or 🎂
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 3 + 2) + "s";
    document.body.appendChild(heart);

    // Clean up
    setTimeout(() => { heart.remove(); }, 5000);
}