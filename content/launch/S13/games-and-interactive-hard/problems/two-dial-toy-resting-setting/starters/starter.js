const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const rules = [];
for (let i = 0; i < data[1]; i++) rules.push(data.slice(2 + 4 * i, 6 + 4 * i));
let presses = 0;

// one press of the button from the setting (x, y); returns the two new numbers
function ask(x, y) {
  if (presses === 900) {
    console.log("Too many questions");
    process.exit(0);
  }
  presses++;
  let left = 1, right = 1;
  for (const [a, b, p, q] of rules) {
    if (x >= a && y >= b) {
      left = Math.max(left, p);
      right = Math.max(right, q);
    }
  }
  return [left, right];
}

// Return [x, y], a setting that ask leaves as it is. Call ask at most 900 times.
function findResting(n) {
  // TODO: your code here
  return [0, 0];
}

console.log(findResting(data[0]).join(" "));
