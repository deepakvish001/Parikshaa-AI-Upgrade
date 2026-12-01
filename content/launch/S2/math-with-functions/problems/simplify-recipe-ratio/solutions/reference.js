const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
// Values are at most 10^12, far below 2^53, so Number keeps them exact.
function gcdOf(a, b) {
  while (b !== 0) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
}

const t = Number(data[0]);
const out = [];
let pos = 1;
for (let k = 0; k < t; k++) {
  const a = Number(data[pos]), b = Number(data[pos + 1]);
  pos += 2;
  const g = gcdOf(a, b);
  // Divide BOTH sides by the same g, so the ratio stays the same.
  out.push(String(a / g) + ":" + String(b / g));
}
process.stdout.write(out.join("\n") + "\n");
