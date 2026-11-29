const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the greatest common divisor of a and b.
// Tip: Euclid's rule, gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
function gcdOf(a, b) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const a = Number(data[1 + 2 * k]), b = Number(data[2 + 2 * k]);
  out.push(gcdOf(a, b) === 1 ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
