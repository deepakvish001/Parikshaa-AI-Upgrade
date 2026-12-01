const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const t = new Array(n), w = new Array(n);
for (let i = 0; i < n; i++) {
  t[i] = data[1 + 2 * i];
  w[i] = data[2 + 2 * i];
}
const order = Array.from({ length: n }, (_, i) => i);
// t[a] * w[b] is at most 10^8, so the cross products are exact. Equal ratios: smaller bag number first.
order.sort((a, b) => {
  const x = t[a] * w[b], y = t[b] * w[a];
  if (x !== y) return x - y;
  return a - b;
});
// The total stays below 10^18, which is past 2^53, so it is added up in BigInt.
let time = 0n, total = 0n;
for (const j of order) {
  time += BigInt(t[j]);
  total += BigInt(w[j]) * time;
}
process.stdout.write(total.toString() + "\n" + order.map((j) => j + 1).join(" ") + "\n");
