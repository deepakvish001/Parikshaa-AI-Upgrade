const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const low = new Array(400005).fill(0);
const pending = new Array(400005).fill(0);

function take(v, x) {
  low[v] -= x;
  pending[v] += x;
}
function push(v) {
  if (pending[v] !== 0) {
    take(2 * v, pending[v]);
    take(2 * v + 1, pending[v]);
    pending[v] = 0;
  }
}

// ops[i] = (t, l, r, x): t = 1 adds load x to transformers l..r, t = 2 replaces transformer l by one of capacity r.
function tripCounts(n, cap, ops) {
  const build = (v, lo, hi) => {
    if (lo === hi) {
      low[v] = cap[lo - 1];
      return;
    }
    const mid = (lo + hi) >> 1;
    build(2 * v, lo, mid);
    build(2 * v + 1, mid + 1, hi);
    low[v] = Math.min(low[2 * v], low[2 * v + 1]);
  };
  const load = (v, lo, hi, l, r, x) => {
    if (l <= lo && hi <= r && low[v] >= x) {
      take(v, x);
      return 0;
    }
    if (lo === hi) {
      low[v] = 1e18;
      return 1;
    }
    push(v);
    const mid = (lo + hi) >> 1;
    let trips = 0;
    if (l <= mid) trips += load(2 * v, lo, mid, l, r, x);
    if (r > mid) trips += load(2 * v + 1, mid + 1, hi, l, r, x);
    low[v] = Math.min(low[2 * v], low[2 * v + 1]);
    return trips;
  };
  const fit = (v, lo, hi, i, c) => {
    if (lo === hi) {
      low[v] = c;
      return;
    }
    push(v);
    const mid = (lo + hi) >> 1;
    if (i <= mid) fit(2 * v, lo, mid, i, c);
    else fit(2 * v + 1, mid + 1, hi, i, c);
    low[v] = Math.min(low[2 * v], low[2 * v + 1]);
  };
  build(1, 1, n);
  const out = [];
  for (const [t, l, r, x] of ops) {
    if (t === 1) out.push(load(1, 1, n, l, r, x));
    else fit(1, 1, n, l, r);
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
  ops.push([t, l, r, t === 1 ? data[at++] : 0]);
}
console.log(tripCounts(n, cap, ops).map(String).join("\n"));
