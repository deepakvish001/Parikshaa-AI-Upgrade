const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const LOWEST = -1e17;
const now = new Array(400005).fill(0);
const peak = new Array(400005).fill(0);
const ta = new Array(400005).fill(0);
const tb = new Array(400005).fill(LOWEST);
const tA = new Array(400005).fill(LOWEST);
const tB = new Array(400005).fill(LOWEST);
const wiped = new Uint8Array(400005);

function pull(v) {
  now[v] = Math.max(now[2 * v], now[2 * v + 1]);
  peak[v] = Math.max(peak[2 * v], peak[2 * v + 1]);
}
function apply(v, a, b, A, B, wipe) {
  const reached = Math.max(now[v] + A, B);
  peak[v] = wipe ? reached : Math.max(peak[v], reached);
  now[v] = Math.max(now[v] + a, b);
  const path = Math.max(ta[v] + A, LOWEST);
  const held = Math.max(tb[v] + A, B, LOWEST);
  if (wipe) {
    tA[v] = path;
    tB[v] = held;
    wiped[v] = 1;
  } else {
    tA[v] = Math.max(tA[v], path);
    tB[v] = Math.max(tB[v], held);
  }
  ta[v] = Math.max(ta[v] + a, LOWEST);
  tb[v] = Math.max(tb[v] + a, b);
}
function push(v) {
  apply(2 * v, ta[v], tb[v], tA[v], tB[v], wiped[v]);
  apply(2 * v + 1, ta[v], tb[v], tA[v], tB[v], wiped[v]);
  ta[v] = 0;
  tb[v] = tA[v] = tB[v] = LOWEST;
  wiped[v] = 0;
}

// ops[i] = (t, l, r, x): t = 1 adds x, t = 2 sets the load to x, t = 3 asks for the highest recorded peak, t = 4 resets the recorders.
function peakRecorder(n, load, ops) {
  const build = (v, lo, hi) => {
    if (lo === hi) {
      now[v] = peak[v] = load[lo - 1];
      return;
    }
    const mid = (lo + hi) >> 1;
    build(2 * v, lo, mid);
    build(2 * v + 1, mid + 1, hi);
    pull(v);
  };
  const update = (v, lo, hi, l, r, a, b, wipe) => {
    if (l <= lo && hi <= r) return apply(v, a, b, a, b, wipe);
    push(v);
    const mid = (lo + hi) >> 1;
    if (l <= mid) update(2 * v, lo, mid, l, r, a, b, wipe);
    if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, a, b, wipe);
    pull(v);
  };
  const ask = (v, lo, hi, l, r) => {
    if (l <= lo && hi <= r) return peak[v];
    push(v);
    const mid = (lo + hi) >> 1;
    let res = LOWEST;
    if (l <= mid) res = ask(2 * v, lo, mid, l, r);
    if (r > mid) res = Math.max(res, ask(2 * v + 1, mid + 1, hi, l, r));
    return res;
  };
  build(1, 1, n);
  const out = [];
  for (const [t, l, r, x] of ops) {
    if (t === 1) update(1, 1, n, l, r, x, LOWEST, 0);
    else if (t === 2) update(1, 1, n, l, r, LOWEST, x, 0);
    else if (t === 3) out.push(ask(1, 1, n, l, r));
    else update(1, 1, n, l, r, 0, LOWEST, 1);
  }
  return out;
}

let at = 0;
const n = data[at++];
const q = data[at++];
const load = data.slice(at, at + n);
at += n;
const ops = [];
for (let i = 0; i < q; i++) {
  const t = data[at++];
  const l = data[at++];
  const r = data[at++];
  ops.push([t, l, r, t === 1 || t === 2 ? data[at++] : 0]);
}
console.log(peakRecorder(n, load, ops).map(String).join("\n"));
