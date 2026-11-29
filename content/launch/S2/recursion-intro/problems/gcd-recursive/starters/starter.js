const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a and b can be up to 10^18, above 2^53, so they are BigInt (use 0n).
// Return gcd(a, b) with Euclid's rule, using recursion (no loop).
// Base case: gcd(a, 0) = a. Recursive case: gcd(a, b) = gcd(b, a % b).
function gcdOf(a, b) {
  // TODO: your code here
  return 0n;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const a = BigInt(data[1 + 2 * k]), b = BigInt(data[2 + 2 * k]);
  out.push(gcdOf(a, b).toString());
}
process.stdout.write(out.join("\n") + "\n");
