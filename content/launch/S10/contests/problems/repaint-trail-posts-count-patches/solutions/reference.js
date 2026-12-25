const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const SIZE = 1 << 18;
const first = new Int8Array(SIZE);
const last = new Int8Array(SIZE);
const to = new Int8Array(SIZE * 3);
const pairs = new Int32Array(SIZE * 9);
const moved = new Int32Array(9);
const code = (c) => (c === "R" ? 0 : c === "G" ? 1 : 2);

function paint(v, f0, f1, f2) {
  const f = [f0, f1, f2];
  moved.fill(0);
  for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) moved[f[x] * 3 + f[y]] += pairs[v * 9 + x * 3 + y];
  pairs.set(moved, v * 9);
  first[v] = f[first[v]];
  last[v] = f[last[v]];
  for (let c = 0; c < 3; c++) to[v * 3 + c] = f[to[v * 3 + c]];
}
function pull(v) {
  const l = 2 * v;
  const r = 2 * v + 1;
  for (let k = 0; k < 9; k++) pairs[v * 9 + k] = pairs[l * 9 + k] + pairs[r * 9 + k];
  pairs[v * 9 + last[l] * 3 + first[r]]++;
  first[v] = first[l];
  last[v] = last[r];
}
function push(v) {
  const a = to[v * 3];
  const b = to[v * 3 + 1];
  const c = to[v * 3 + 2];
  if (a === 0 && b === 1 && c === 2) return;
  paint(2 * v, a, b, c);
  paint(2 * v + 1, a, b, c);
  to[v * 3] = 0;
  to[v * 3 + 1] = 1;
  to[v * 3 + 2] = 2;
}
function build(v, lo, hi, s) {
  for (let c = 0; c < 3; c++) to[v * 3 + c] = c;
  if (lo === hi) {
    first[v] = last[v] = code(s[lo - 1]);
    return;
  }
  const mid = (lo + hi) >> 1;
  build(2 * v, lo, mid, s);
  build(2 * v + 1, mid + 1, hi, s);
  pull(v);
}
function update(v, lo, hi, l, r, f) {
  if (r < lo || hi < l) return;
  if (l <= lo && hi <= r) {
    paint(v, f[0], f[1], f[2]);
    return;
  }
  push(v);
  const mid = (lo + hi) >> 1;
  update(2 * v, lo, mid, l, r, f);
  update(2 * v + 1, mid + 1, hi, l, r, f);
  pull(v);
}
let before = -1;
let changes = 0;
function query(v, lo, hi, l, r) {
  if (r < lo || hi < l) return;
  if (l <= lo && hi <= r) {
    for (let k = 0; k < 9; k++) if (k % 4 !== 0) changes += pairs[v * 9 + k];
    if (before >= 0 && before !== first[v]) changes++;
    before = last[v];
    return;
  }
  push(v);
  const mid = (lo + hi) >> 1;
  query(2 * v, lo, mid, l, r);
  query(2 * v + 1, mid + 1, hi, l, r);
}
// orders: [kind, l, r, table]. Return the answers of the orders of kind 2.
function paintPatches(n, posts, orders) {
  build(1, 1, n, posts);
  const answers = [];
  for (const [kind, l, r, table] of orders) {
    if (kind === 1) {
      update(1, 1, n, l, r, [code(table[0]), code(table[1]), code(table[2])]);
    } else {
      before = -1;
      changes = 0;
      query(1, 1, n, l, r);
      answers.push(changes + 1);
    }
  }
  return answers;
}

const n = Number(data[0]);
const q = Number(data[1]);
const orders = [];
let at = 3;
for (let i = 0; i < q; i++) {
  const kind = Number(data[at]);
  const l = Number(data[at + 1]);
  const r = Number(data[at + 2]);
  at += 3;
  orders.push([kind, l, r, kind === 1 ? data[at++] : ""]);
}
console.log(paintPatches(n, data[2], orders).join("\n"));
