const hourHand = document.getElementById("hour");
const minuteHand = document.getElementById("minute");
const secondHand = document.getElementById("second");

const digitalClock = document.getElementById("digitalClock");

function updateClock() {

    // Get current time
    const now = new Date();

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const milliseconds = now.getMilliseconds();

    // Calculate angles
    const hourRotation = (hours % 12) * 30 + minutes * 0.5;

    const minuteRotation = minutes * 6 + seconds * 0.1;

    const secondRotation = seconds * 6 + milliseconds * 0.006;

    // Rotate clock hands
    hourHand.style.transform =
        `translateX(-50%) rotate(${hourRotation}deg)`;

    minuteHand.style.transform =
        `translateX(-50%) rotate(${minuteRotation}deg)`;

    secondHand.style.transform =
        `translateX(-50%) rotate(${secondRotation}deg)`;

    // Display digital time
    const formattedTime = now.toLocaleTimeString("en-IN", {
        hour12: true
    });

    digitalClock.textContent = formattedTime;
}

// Update clock continuously
setInterval(updateClock, 50);

// Initial clock update
updateClock();

const toggleButton = document.getElementById("toggleButton");
toggleButton.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        toggleButton.textContent = " Light Mode";
    } else {
        toggleButton.textContent = " Dark Mode";
    }

});