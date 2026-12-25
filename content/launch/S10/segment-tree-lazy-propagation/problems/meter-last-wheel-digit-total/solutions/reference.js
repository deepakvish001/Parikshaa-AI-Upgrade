const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const cnt = new Int32Array(400005 * 10);
const shift = new Int32Array(400005);
const moved = new Int32Array(10);

function pull(v) {
  for (let d = 0; d < 10; d++) cnt[10 * v + d] = cnt[20 * v + d] + cnt[20 * v + 10 + d];
}
function turn(v, k) {
  for (let d = 0; d < 10; d++) moved[(d + k) % 10] = cnt[10 * v + d];
  cnt.set(moved, 10 * v);
  shift[v] = (shift[v] + k) % 10;
}
function push(v) {
  if (shift[v]) {
    turn(2 * v, shift[v]);
    turn(2 * v + 1, shift[v]);
    shift[v] = 0;
  }
}

// ops[i] = (t, l, r, k): t = 1 adds k units to meters l..r, t = 2 asks for the digit total of l..r.
function dialSum(n, dial, ops) {
  const build = (v, lo, hi) => {
    if (lo === hi) {
      cnt[10 * v + dial[lo - 1]] = 1;
      return;
    }
    const mid = (lo + hi) >> 1;
    build(2 * v, lo, mid);
    build(2 * v + 1, mid + 1, hi);
    pull(v);
  };
  const update = (v, lo, hi, l, r, k) => {
    if (l <= lo && hi <= r) return turn(v, k);
    push(v);
    const mid = (lo + hi) >> 1;
    if (l <= mid) update(2 * v, lo, mid, l, r, k);
    if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, k);
    pull(v);
  };
  const ask = (v, lo, hi, l, r) => {
    let res = 0;
    if (l <= lo && hi <= r) {
      for (let d = 1; d < 10; d++) res += d * cnt[10 * v + d];
      return res;
    }
    push(v);
    const mid = (lo + hi) >> 1;
    if (l <= mid) res += ask(2 * v, lo, mid, l, r);
    if (r > mid) res += ask(2 * v + 1, mid + 1, hi, l, r);
    return res;
  };
  build(1, 1, n);
  const out = [];
  for (const [t, l, r, k] of ops) {
    if (t === 1) update(1, 1, n, l, r, k % 10);
    else out.push(ask(1, 1, n, l, r));
  }
  return out;
}

let at = 0;
const n = data[at++];
const q = data[at++];
const dial = data.slice(at, at + n);
at += n;
const ops = [];
for (let i = 0; i < q; i++) {
  const t = data[at++];
  const l = data[at++];
  const r = data[at++];
  ops.push([t, l, r, t === 1 ? data[at++] : 0]);
}
console.log(dialSum(n, dial, ops).map(String).join("\n"));
