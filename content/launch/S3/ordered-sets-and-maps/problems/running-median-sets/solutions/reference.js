const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// JavaScript has no sorted multiset. Read every line first, sort the different values once,
// and count copies per value in a Fenwick tree. The lower median is the ((k + 1) / 2)-th value
// in sorted order. Values are at most 2 * 10^9 in size, far below 2^53, so Number is exact.
const q = Number(data[0]);
const kind = new Int8Array(q), val = new Array(q).fill(0);
let pos = 1;
const all = [];
for (let k = 0; k < q; k++) {
  const op = data[pos++];
  if (op === "median") {
    kind[k] = 2;
  } else {
    kind[k] = op === "add" ? 0 : 1;
    val[k] = Number(data[pos++]);
    all.push(val[k]);
  }
}
all.sort((a, b) => a - b);
const keys = [];
for (const v of all) if (keys.length === 0 || keys[keys.length - 1] !== v) keys.push(v);
const D = keys.length;
const index = new Map();
keys.forEach((v, i) => index.set(v, i));
const tree = new Int32Array(D + 1);
let LOG = 1;
while (LOG * 2 <= D) LOG *= 2;
const bump = (i, d) => {
  for (i++; i <= D; i += i & -i) tree[i] += d;
};
const kth = (r) => {
  let at = 0;
  for (let step = LOG; step > 0; step >>= 1) {
    if (at + step <= D && tree[at + step] < r) {
      at += step;
      r -= tree[at];
    }
  }
  return at;
};
const out = [];
let size = 0;
for (let k = 0; k < q; k++) {
  if (kind[k] === 0) {
    bump(index.get(val[k]), 1);
    size++;
  } else if (kind[k] === 1) {
    bump(index.get(val[k]), -1);
    size--;
  } else {
    out.push(size === 0 ? "EMPTY" : String(keys[kth((size + 1) >> 1)]));
  }
}
process.stdout.write(out.join("\n") + "\n");
