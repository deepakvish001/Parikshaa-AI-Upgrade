// Sums reach 8 * 10^13 in size, below 2^53, but BigInt keeps every step exact
// without having to argue about it.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const a = [];
let total = 0n;
for (let i = 1; i <= n; i++) {
  const x = BigInt(data[i]);
  a.push(x);
  total += x;
}
let best = -1n;
let bestK = 0;
let pre = 0n;
for (let k = 1; k < n; k++) {
  pre += a[k - 1];
  let diff = 2n * pre - total;
  if (diff < 0n) diff = -diff;
  if (best < 0n || diff < best) {
    best = diff;
    bestK = k;
  }
}
process.stdout.write(`${best} ${bestK}\n`);
