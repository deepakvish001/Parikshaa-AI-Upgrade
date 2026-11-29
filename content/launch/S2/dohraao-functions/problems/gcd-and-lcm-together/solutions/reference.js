const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
function gcdOf(a, b) {
  while (b !== 0) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
}

// Divide first, then multiply. The lcm can reach about 10^18, past the exact range
// of a JS number, so the multiplication is done in BigInt.
function lcmOf(a, b) {
  const g = gcdOf(a, b);
  return BigInt(a / g) * BigInt(b);
}

const t = Number(data[0]);
const out = [];
let pos = 1;
for (let k = 0; k < t; k++) {
  const a = Number(data[pos]), b = Number(data[pos + 1]);
  pos += 2;
  out.push(gcdOf(a, b) + " " + lcmOf(a, b).toString());
}
process.stdout.write(out.join("\n") + "\n");
