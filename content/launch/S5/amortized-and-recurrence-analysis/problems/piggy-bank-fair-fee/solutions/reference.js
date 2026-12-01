const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function gcdOf(x, y) {
  while (y !== 0n) {
    const r = x % y;
    x = y;
    y = r;
  }
  return x;
}

// Smallest fee as a reduced fraction [num, den]: S(i) / i at the last growth push, or 1.
// n and c pass 2^53, so everything is BigInt.
function fairFee(n, c, f) {
  let num = 1n;
  let den = 1n;
  let cap = c;
  let copies = 0n;
  while (cap <= n - 1n) {
    copies += cap;
    const i = cap + 1n;
    num = i + copies;
    den = i;
    if (cap > (n - 1n) / f) break;
    cap *= f;
  }
  const g = gcdOf(num, den);
  return [num / g, den / g];
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = BigInt(data[1 + 3 * q]), c = BigInt(data[2 + 3 * q]), f = BigInt(data[3 + 3 * q]);
  const r = fairFee(n, c, f);
  out.push(r[0].toString() + "/" + r[1].toString());
}
process.stdout.write(out.join("\n") + "\n");
