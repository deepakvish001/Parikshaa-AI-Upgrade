const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// n and the product (up to 9^18) can be above 2^53, so they are BigInt (use 10n).
// Return the product of the digits of n, using recursion (no loop).
// Base case: n < 10n. Recursive case: last digit times digitProduct(n / 10n).
function digitProduct(n) {
  // TODO: your code here
  return 0n;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = BigInt(data[1 + k]);
  out.push(digitProduct(n).toString());
}
process.stdout.write(out.join("\n") + "\n");
