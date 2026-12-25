const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const node = new Array(400005);
const pending = new Int32Array(400005);

function join(a, b) {
  const low = Math.min(a.low, b.low);
  const none = { pre: 0, suf: 0, best: 0 };
  const x = a.low === low ? a : none;
  const y = b.low === low ? b : none;
  return {
    len: a.len + b.len,
    low,
    pre: x.pre === a.len ? a.len + y.pre : x.pre,
    suf: y.suf === b.len ? b.len + x.suf : y.suf,
    best: Math.max(x.best, y.best, x.suf + y.pre),
  };
}
function addTo(v, d) {
  node[v].low += d;
  pending[v] += d;
}
function push(v) {
  if (pending[v] !== 0) {
    addTo(2 * v, pending[v]);
    addTo(2 * v + 1, pending[v]);
    pending[v] = 0;
  }
}

// ops[i] = (t, l, r, 0): t = 1 opens a permit on l..r, t = 2 closes one, t = 3 asks for the longest free run inside l..r.
function freeStretch(n, ops) {
  const build = (v, lo, hi) => {
    const len = hi - lo + 1;
    node[v] = { len, low: 0, pre: len, suf: len, best: len };
    if (lo === hi) return;
    const mid = (lo + hi) >> 1;
    build(2 * v, lo, mid);
    build(2 * v + 1, mid + 1, hi);
  };
  const update = (v, lo, hi, l, r, d) => {
    if (l <= lo && hi <= r) return addTo(v, d);
    push(v);
    const mid = (lo + hi) >> 1;
    if (l <= mid) update(2 * v, lo, mid, l, r, d);
    if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, d);
    node[v] = join(node[2 * v], node[2 * v + 1]);
  };
  const ask = (v, lo, hi, l, r) => {
    if (l <= lo && hi <= r) return node[v];
    push(v);
    const mid = (lo + hi) >> 1;
    if (r <= mid) return ask(2 * v, lo, mid, l, r);
    if (l > mid) return ask(2 * v + 1, mid + 1, hi, l, r);
    return join(ask(2 * v, lo, mid, l, r), ask(2 * v + 1, mid + 1, hi, l, r));
  };
  build(1, 1, n);
  const out = [];
  for (const [t, l, r] of ops) {
    if (t === 3) {
      const res = ask(1, 1, n, l, r);
      out.push(res.low === 0 ? res.best : 0);
    } else {
      update(1, 1, n, l, r, t === 1 ? 1 : -1);
    }
  }
  return out;
}

let at = 0;
const n = data[at++];
const q = data[at++];
const ops = [];
for (let i = 0; i < q; i++) {
  const t = data[at++];
  const l = data[at++];
  const r = data[at++];
  ops.push([t, l, r, false ? data[at++] : 0]);
}
console.log(freeStretch(n, ops).map(String).join("\n"));
