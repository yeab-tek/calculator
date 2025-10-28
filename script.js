// Get display and all buttons
const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.btn');

let currentInput = ""; // stores what the user types

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (value === "C") {
      // Clear all
      currentInput = "";
      display.value = "0";
    } 
    else if (value === "←") {
      // Backspace
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput || "0";
    } 
    else if (value === "=") {
      // Evaluate expression safely
      try {
        currentInput = eval(currentInput.replace("×", "*").replace("÷", "/")).toString();
        display.value = currentInput;
      } catch {
        display.value = "Error";
        currentInput = "";
      }
    } 
    else {
      // Add number or operator
      currentInput += value;
      display.value = currentInput;
    }
  });
});