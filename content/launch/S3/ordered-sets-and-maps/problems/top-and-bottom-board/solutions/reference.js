// Bids are at most 10^9, so Number keeps them exactly. JavaScript has no multiset: read every
// operation, sort the different bids once, and keep a count per bid in a Fenwick tree. The
// smallest bid is the 1st copy in sorted order, the largest is the size-th copy.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const ops = [];
const vals = [];
let pos = 1;
for (let k = 0; k < q; k++) {
  const op = data[pos++];
  if (op === "extremes") ops.push([0, 0]);
  else {
    const x = Number(data[pos++]);
    ops.push([op === "add" ? 1 : -1, x]);
    vals.push(x);
  }
}
const keys = Array.from(new Set(vals)).sort((a, b) => a - b);
const rank = new Map(keys.map((v, i) => [v, i + 1]));
const D = keys.length;
const tree = new Int32Array(D + 1);
let top = 1;
while (top * 2 <= D) top *= 2;
function kth(k) {
  let p = 0;
  for (let step = top; step > 0; step >>= 1) {
    if (p + step <= D && tree[p + step] < k) {
      p += step;
      k -= tree[p];
    }
  }
  return keys[p];
}
const out = [];
let size = 0;
for (const [d, x] of ops) {
  if (d === 0) {
    out.push(size === 0 ? "EMPTY" : kth(1) + " " + kth(size));
    continue;
  }
  for (let i = rank.get(x); i <= D; i += i & -i) tree[i] += d;
  size += d;
}
process.stdout.write(out.join("\n") + "\n");
