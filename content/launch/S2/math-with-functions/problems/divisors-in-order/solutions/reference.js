const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Prints every divisor of n in increasing order on one line, with no array of divisors.
// n is at most 10^10, so i * i and n / i stay exact in a Number.
let line = "";
function printDivisors(n) {
  line = "";
  // Loop 1, going up: every small divisor i (i * i <= n), smallest first.
  let i = 1;
  while (i * i <= n) {
    if (n % i === 0) line += (i > 1 ? " " : "") + i;
    i++;
  }
  // Now i * i > n. Step back to the last i with i * i <= n.
  i--;
  // Loop 2, going down: the partner n / i of each small divisor, smallest first.
  while (i >= 1) {
    // Skip the square root: when i * i == n, the partner is i itself.
    if (n % i === 0 && i * i !== n) line += " " + n / i;
    i--;
  }
  return line;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(printDivisors(Number(data[1 + k])));
process.stdout.write(out.join("\n") + "\n");
