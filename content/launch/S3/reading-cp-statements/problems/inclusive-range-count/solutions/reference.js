// Values reach 10^18, far past 2^53, so every number is a BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const LIMIT = 10n ** 18n;
const between = (l, r, d) => r / d - (l - 1n) / d;  // multiples of d in l..r, both ends
const gcd = (x, y) => {
  while (y !== 0n) [x, y] = [y, x % y];
  return x;
};
const q = Number(data[0]);
const k = BigInt(data[1]);
const a = BigInt(data[2]);
const b = BigInt(data[3]);
const g = gcd(a, b);
// BigInt never overflows; the cap keeps the same logic as C++ and Java.
const both = a / g > LIMIT / b ? LIMIT + 1n : (a / g) * b;
const out = [];
let pos = 4;
for (let i = 0; i < q; i++) {
  const l = BigInt(data[pos++]);
  const r = BigInt(data[pos++]);
  const sealed = between(l, r, k);
  const kept = r - l + 1n - between(l, r, a) - between(l, r, b) + between(l, r, both);
  out.push(`${sealed} ${kept}`);
}
process.stdout.write(out.join("\n") + "\n");
