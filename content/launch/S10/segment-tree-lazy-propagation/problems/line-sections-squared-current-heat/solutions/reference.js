const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// the sums pass 2^53, so they are BigInt
const base = new Array(400005).fill(0n);
const flow = new Array(400005).fill(0n);
const heat = new Array(400005).fill(0n);
const pending = new Array(400005).fill(0n);

function pull(v) {
  flow[v] = flow[2 * v] + flow[2 * v + 1];
  heat[v] = heat[2 * v] + heat[2 * v + 1];
}
function change(v, x) {
  heat[v] += 2n * x * flow[v] + x * x * base[v];
  flow[v] += x * base[v];
  pending[v] += x;
}
function push(v) {
  if (pending[v] !== 0n) {
    change(2 * v, pending[v]);
    change(2 * v + 1, pending[v]);
    pending[v] = 0n;
  }
}

// ops[i] = (t, l, r, x): t = 1 adds x to the current of sections l..r, t = 2 asks for the heat of l..r.
function heatLoss(n, res, cur, ops) {
  const build = (v, lo, hi) => {
    if (lo === hi) {
      base[v] = BigInt(res[lo - 1]);
      flow[v] = base[v] * BigInt(cur[lo - 1]);
      heat[v] = flow[v] * BigInt(cur[lo - 1]);
      return;
    }
    const mid = (lo + hi) >> 1;
    build(2 * v, lo, mid);
    build(2 * v + 1, mid + 1, hi);
    base[v] = base[2 * v] + base[2 * v + 1];
    pull(v);
  };
  const update = (v, lo, hi, l, r, x) => {
    if (l <= lo && hi <= r) return change(v, x);
    push(v);
    const mid = (lo + hi) >> 1;
    if (l <= mid) update(2 * v, lo, mid, l, r, x);
    if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, x);
    pull(v);
  };
  const ask = (v, lo, hi, l, r) => {
    if (l <= lo && hi <= r) return heat[v];
    push(v);
    const mid = (lo + hi) >> 1;
    let total = 0n;
    if (l <= mid) total += ask(2 * v, lo, mid, l, r);
    if (r > mid) total += ask(2 * v + 1, mid + 1, hi, l, r);
    return total;
  };
  build(1, 1, n);
  const out = [];
  for (const [t, l, r, x] of ops) {
    if (t === 1) update(1, 1, n, l, r, BigInt(x));
    else out.push(ask(1, 1, n, l, r));
  }
  return out;
}

let at = 0;
const n = data[at++];
const q = data[at++];
const res = data.slice(at, at + n);
at += n;
const cur = data.slice(at, at + n);
at += n;
const ops = [];
for (let i = 0; i < q; i++) {
  const t = data[at++];
  const l = data[at++];
  const r = data[at++];
  ops.push([t, l, r, t === 1 ? data[at++] : 0]);
}
console.log(heatLoss(n, res, cur, ops).map(String).join("\n"));
