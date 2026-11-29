const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Drop the last digit until nothing is left. Zeros inside n count as digits too.
function countDigits(n) {
  let count = 0;
  while (n > 0) {
    count++;
    n = Math.floor(n / 10);
  }
  return count;
}

// Multiply base into result exp times. power(x, 0) = 1.
function power(base, exp) {
  let result = 1;
  for (let i = 0; i < exp; i++) result *= base;
  return result;
}

// Every digit raised to the number of digits, all added up.
// The sum stays below 4 * 10^9, well inside the exact range of a JS number.
function digitPowerSum(n) {
  const k = countDigits(n);
  let total = 0;
  while (n > 0) {
    total += power(n % 10, k);
    n = Math.floor(n / 10);
  }
  return total;
}

const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) {
  const n = Number(data[i]);
  out.push(digitPowerSum(n) === n ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
