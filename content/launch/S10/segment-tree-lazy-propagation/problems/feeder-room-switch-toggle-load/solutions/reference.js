const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const total = new Array(400005).fill(0);
const live = new Array(400005).fill(0);
const flip = new Uint8Array(400005);

function press(v) {
  live[v] = total[v] - live[v];
  flip[v] ^= 1;
}
function push(v) {
  if (flip[v]) {
    press(2 * v);
    press(2 * v + 1);
    flip[v] = 0;
  }
}

// ops[i] = (t, l, r, 0): t = 1 toggles switches l..r, t = 2 asks for the ON load of l..r.
function feederLoad(n, load, on, ops) {
  const build = (v, lo, hi) => {
    if (lo === hi) {
      total[v] = load[lo - 1];
      live[v] = load[lo - 1] * on[lo - 1];
      return;
    }
    const mid = (lo + hi) >> 1;
    build(2 * v, lo, mid);
    build(2 * v + 1, mid + 1, hi);
    total[v] = total[2 * v] + total[2 * v + 1];
    live[v] = live[2 * v] + live[2 * v + 1];
  };
  const toggle = (v, lo, hi, l, r) => {
    if (l <= lo && hi <= r) return press(v);
    push(v);
    const mid = (lo + hi) >> 1;
    if (l <= mid) toggle(2 * v, lo, mid, l, r);
    if (r > mid) toggle(2 * v + 1, mid + 1, hi, l, r);
    live[v] = live[2 * v] + live[2 * v + 1];
  };
  const ask = (v, lo, hi, l, r) => {
    if (l <= lo && hi <= r) return live[v];
    push(v);
    const mid = (lo + hi) >> 1;
    let res = 0;
    if (l <= mid) res += ask(2 * v, lo, mid, l, r);
    if (r > mid) res += ask(2 * v + 1, mid + 1, hi, l, r);
    return res;
  };
  build(1, 1, n);
  const out = [];
  for (const [t, l, r] of ops) {
    if (t === 1) toggle(1, 1, n, l, r);
    else out.push(ask(1, 1, n, l, r));
  }
  return out;
}

let at = 0;
const n = data[at++];
const q = data[at++];
const load = data.slice(at, at + n);
at += n;
const on = data.slice(at, at + n);
at += n;
const ops = [];
for (let i = 0; i < q; i++) {
  const t = data[at++];
  const l = data[at++];
  const r = data[at++];
  ops.push([t, l, r, false ? data[at++] : 0]);
}
console.log(feederLoad(n, load, on, ops).map(String).join("\n"));
