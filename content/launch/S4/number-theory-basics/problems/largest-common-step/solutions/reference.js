// Values go up to 10^18, above 2^53, so they are read as BigInt: a Number would lose digits.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(BigInt(data[1 + i]));

function euclid(x, y) {
  while (y !== 0n) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

// d works exactly when d divides every a[i] - a[0]: the answer is the gcd of the differences.
let g = 0n;
for (let i = 1; i < n; i++) {
  const diff = a[i] >= a[0] ? a[i] - a[0] : a[0] - a[i];
  g = euclid(g, diff);
}
process.stdout.write((g > 0n ? g.toString() : "-1") + "\n");
