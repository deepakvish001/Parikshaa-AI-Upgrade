const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a and b can be up to 10^18, above 2^53, so we use BigInt (0n, ...).
function gcdOf(a, b) {
  // Base case: gcd(a, 0) = a.
  if (b === 0n) return a;
  // Euclid's rule: gcd(a, b) = gcd(b, a % b). The second number gets smaller.
  const r = a % b;
  return gcdOf(b, r);
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const a = BigInt(data[1 + 2 * k]), b = BigInt(data[2 + 2 * k]);
  out.push(gcdOf(a, b).toString());
}
process.stdout.write(out.join("\n") + "\n");
