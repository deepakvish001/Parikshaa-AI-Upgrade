const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the gcd of a and b with Euclid: gcd(a, b) = gcd(b, a % b), gcd(a, 0) = a.
function gcdOf(a, b) {
  // TODO: your code here
  return 1;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const a = Number(data[1 + 2 * k]), b = Number(data[2 + 2 * k]);
  // TODO: use gcdOf to bring a:b to lowest terms
  const p = a;
  const q = b;
  out.push(String(p) + ":" + String(q));
}
process.stdout.write(out.join("\n") + "\n");
