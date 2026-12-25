const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const total = new Array(400005).fill(0);
const room = new Array(400005).fill(0);
const edge = new Int32Array(400005);
const mark = new Int32Array(400005);
let units = 0;
let last = 0;

function pull(v) {
  room[v] = room[2 * v] + room[2 * v + 1];
  edge[v] = edge[2 * v + 1] || edge[2 * v];
}
// m = 1: every battery of the node is full, m = 2: every one is empty
function put(v, hi, m) {
  mark[v] = m;
  room[v] = m === 1 ? 0 : total[v];
  edge[v] = m === 1 ? 0 : hi;
}
function push(v, lo, hi) {
  if (mark[v]) {
    put(2 * v, (lo + hi) >> 1, mark[v]);
    put(2 * v + 1, hi, mark[v]);
    mark[v] = 0;
  }
}

// ops[i] = (t, a, b, 0): t = 1 sends a van to battery a with b units, t = 2 takes batteries a..b out and empties them.
function chargeRack(n, cap, ops) {
  const build = (v, lo, hi) => {
    if (lo === hi) {
      total[v] = room[v] = cap[lo - 1];
      edge[v] = lo;
      return;
    }
    const mid = (lo + hi) >> 1;
    build(2 * v, lo, mid);
    build(2 * v + 1, mid + 1, hi);
    total[v] = total[2 * v] + total[2 * v + 1];
    pull(v);
  };
  const pour = (v, lo, hi, p) => {
    if (hi < p || units === 0 || room[v] === 0) return;
    if (p <= lo && room[v] <= units) {
      units -= room[v];
      last = edge[v];
      put(v, hi, 1);
      return;
    }
    if (lo === hi) {
      room[v] -= units;
      units = 0;
      last = lo;
      return;
    }
    push(v, lo, hi);
    const mid = (lo + hi) >> 1;
    pour(2 * v, lo, mid, p);
    pour(2 * v + 1, mid + 1, hi, p);
    pull(v);
  };
  const drain = (v, lo, hi, l, r) => {
    if (l <= lo && hi <= r) {
      const got = total[v] - room[v];
      put(v, hi, 2);
      return got;
    }
    push(v, lo, hi);
    const mid = (lo + hi) >> 1;
    let got = 0;
    if (l <= mid) got += drain(2 * v, lo, mid, l, r);
    if (r > mid) got += drain(2 * v + 1, mid + 1, hi, l, r);
    pull(v);
    return got;
  };
  build(1, 1, n);
  const out = [];
  for (const [t, l, r] of ops) {
    if (t === 1) {
      units = r;
      last = 0;
      pour(1, 1, n, l);
      out.push([last, units]);
    } else {
      out.push([drain(1, 1, n, l, r)]);
    }
  }
  return out;
}

let at = 0;
const n = data[at++];
const q = data[at++];
const cap = data.slice(at, at + n);
at += n;
const ops = [];
for (let i = 0; i < q; i++) {
  const t = data[at++];
  const l = data[at++];
  const r = data[at++];
  ops.push([t, l, r, false ? data[at++] : 0]);
}
console.log(chargeRack(n, cap, ops).map((line) => line.join(" ")).join("\n"));
