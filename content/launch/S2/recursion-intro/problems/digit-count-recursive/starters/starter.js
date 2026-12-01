const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// n can be up to 10^18, above 2^53, so it is a BigInt (use 10n). Return a normal number.
// Return the number of digits of n (0 has 1 digit), using recursion (no loop).
// Base case: n < 10n. Recursive case: use digitCount(n / 10n).
function digitCount(n) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = BigInt(data[1 + k]);
  out.push(String(digitCount(n)));
}
process.stdout.write(out.join("\n") + "\n");
