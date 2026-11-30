const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return d! = 1 * 2 * ... * d. Remember: 0! is 1.
function factorial(d) {
  // TODO: your code here
  return 0;
}

// Return the sum of factorial(digit) over every digit of n.
function digitFactorialSum(n) {
  // TODO: your code here
  return 0;
}

// Return true if digitFactorialSum(n) equals n.
function isStrong(n) {
  // TODO: your code here
  return false;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  out.push(isStrong(Number(data[k])) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
