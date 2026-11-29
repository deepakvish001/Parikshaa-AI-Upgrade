const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return how many digits n has. n is at least 1.
function countDigits(n) {
  // TODO: your code here
  return 0;
}

// Return base raised to exp, with a loop. power(x, 0) is 1.
function power(base, exp) {
  // TODO: your code here
  return 1;
}

// Return the sum of every digit of n raised to countDigits(n).
// Tip: drop the last digit with n = Math.floor(n / 10).
function digitPowerSum(n) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) {
  const n = Number(data[i]);
  out.push(digitPowerSum(n) === n ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
