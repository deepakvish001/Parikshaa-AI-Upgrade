const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const HUGE_V = 1e15;
const low = new Array(400005).fill(0);
const high = new Array(400005).fill(0);
const shiftBy = new Array(400005).fill(0);
const bottom = new Array(400005).fill(-HUGE_V);
const top_ = new Array(400005).fill(HUGE_V);

const clip = (y, b, c) => (y < b ? b : y > c ? c : y);
function pull(v) {
  low[v] = Math.min(low[2 * v], low[2 * v + 1]);
  high[v] = Math.max(high[2 * v], high[2 * v + 1]);
}
function apply(v, a, b, c) {
  low[v] = clip(low[v] + a, b, c);
  high[v] = clip(high[v] + a, b, c);
  shiftBy[v] += a;
  bottom[v] = clip(bottom[v] + a, b, c);
  top_[v] = clip(top_[v] + a, b, c);
}
function push(v) {
  apply(2 * v, shiftBy[v], bottom[v], top_[v]);
  apply(2 * v + 1, shiftBy[v], bottom[v], top_[v]);
  shiftBy[v] = 0;
  bottom[v] = -HUGE_V;
  top_[v] = HUGE_V;
}

// ops[i] = (t, l, r, x): t = 1 pushes x units into (or draws from) batteries l..r, t = 2 asks for the lowest and highest charge.
function bankLevels(n, C, charge, ops) {
  const build = (v, lo, hi) => {
    if (lo === hi) {
      low[v] = high[v] = charge[lo - 1];
      return;
    }
    const mid = (lo + hi) >> 1;
    build(2 * v, lo, mid);
    build(2 * v + 1, mid + 1, hi);
    pull(v);
  };
  const update = (v, lo, hi, l, r, x) => {
    if (l <= lo && hi <= r) return apply(v, x, 0, C);
    push(v);
    const mid = (lo + hi) >> 1;
    if (l <= mid) update(2 * v, lo, mid, l, r, x);
    if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, x);
    pull(v);
  };
  let least = 0;
  let most = 0;
  const ask = (v, lo, hi, l, r) => {
    if (l <= lo && hi <= r) {
      least = Math.min(least, low[v]);
      most = Math.max(most, high[v]);
      return;
    }
    push(v);
    const mid = (lo + hi) >> 1;
    if (l <= mid) ask(2 * v, lo, mid, l, r);
    if (r > mid) ask(2 * v + 1, mid + 1, hi, l, r);
  };
  build(1, 1, n);
  const out = [];
  for (const [t, l, r, x] of ops) {
    if (t === 1) {
      update(1, 1, n, l, r, x);
    } else {
      least = HUGE_V;
      most = -HUGE_V;
      ask(1, 1, n, l, r);
      out.push([least, most]);
    }
  }
  return out;
}

let at = 0;
const n = data[at++];
const q = data[at++];
const C = data[at++];
const charge = data.slice(at, at + n);
at += n;
const ops = [];
for (let i = 0; i < q; i++) {
  const t = data[at++];
  const l = data[at++];
  const r = data[at++];
  ops.push([t, l, r, t === 1 ? data[at++] : 0]);
}
console.log(bankLevels(n, C, charge, ops).map((line) => line.join(" ")).join("\n"));
