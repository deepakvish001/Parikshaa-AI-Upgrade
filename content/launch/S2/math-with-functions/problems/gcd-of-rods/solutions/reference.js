const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
// Lengths are at most 10^12, far below 2^53, so Number keeps them exact.
function gcdOf(a, b) {
  while (b !== 0) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
}

const n = Number(data[0]);
// g is the gcd of the rods read so far. gcdOf(0, x) = x, so 0 is a safe start.
let g = 0;
for (let k = 0; k < n; k++) {
  const length = Number(data[1 + k]);
  g = gcdOf(g, length);
}
process.stdout.write(String(g) + "\n");
