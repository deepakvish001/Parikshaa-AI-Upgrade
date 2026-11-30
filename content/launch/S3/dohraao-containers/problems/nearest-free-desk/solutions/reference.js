// JavaScript has no TreeSet. isFree marks the free desks, and a Fenwick tree counts the free
// desks up to any desk; kth(r) walks down the tree to the r-th free desk, in O(log n).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const q = Number(data[1]);
const tree = new Int32Array(n + 1);
const isFree = new Uint8Array(n + 1);
const sheet = data[2];
let total = 0;
for (let d = 1; d <= n; d++) {
  isFree[d] = sheet[d - 1] === "." ? 1 : 0;
  total += isFree[d];
  tree[d] += isFree[d];
  const p = d + (d & -d);
  if (p <= n) tree[p] += tree[d];
}
let LOG = 1;
while (LOG * 2 <= n) LOG *= 2;
function add(i, delta) {
  for (; i <= n; i += i & -i) tree[i] += delta;
}
function prefix(i) {
  let s = 0;
  for (; i > 0; i -= i & -i) s += tree[i];
  return s;
}
function kth(r) {
  let at = 0;
  for (let step = LOG; step > 0; step >>= 1) {
    if (at + step <= n && tree[at + step] < r) {
      at += step;
      r -= tree[at];
    }
  }
  return at + 1;
}
const out = [];
let pos = 3;
for (let k = 0; k < q; k++) {
  const op = data[pos];
  const x = Number(data[pos + 1]);
  pos += 2;
  if (op === "take") {
    if (isFree[x]) { isFree[x] = 0; add(x, -1); total--; }
  } else if (op === "free") {
    if (!isFree[x]) { isFree[x] = 1; add(x, 1); total++; }
  } else if (total === 0) {
    out.push("NONE");
  } else if (isFree[x]) {
    out.push(String(x));
  } else {
    const c = prefix(x);
    const lo = c > 0 ? kth(c) : 0;
    const hi = c < total ? kth(c + 1) : 0;
    out.push(String(hi === 0 || (lo > 0 && x - lo <= hi - x) ? lo : hi));
  }
}
process.stdout.write(out.join("\n") + "\n");
