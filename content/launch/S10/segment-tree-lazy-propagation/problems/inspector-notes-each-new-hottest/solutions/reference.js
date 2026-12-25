const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ops holds [1, l, r, x] or [2, l, r]. Return the count of every walk.
function notedCounts(n, temp, ops) {
  const top = new Float64Array(4 * n), add = new Float64Array(4 * n);
  const right = new Int32Array(4 * n);
  function shift(node, x) {
    top[node] += x;
    add[node] += x;
  }
  function push(node) {
    if (add[node]) {
      shift(2 * node, add[node]);
      shift(2 * node + 1, add[node]);
      add[node] = 0;
    }
  }
  function beat(node, lo, hi, bar) {
    if (top[node] <= bar) return 0;
    if (lo === hi) return 1;
    push(node);
    const mid = (lo + hi) >> 1;
    if (top[2 * node] <= bar) return beat(2 * node + 1, mid + 1, hi, bar);
    return beat(2 * node, lo, mid, bar) + right[node];
  }
  function pull(node, mid, hi) {
    top[node] = Math.max(top[2 * node], top[2 * node + 1]);
    right[node] = beat(2 * node + 1, mid + 1, hi, top[2 * node]);
  }
  function build(node, lo, hi) {
    if (lo === hi) {
      top[node] = temp[lo];
      return;
    }
    const mid = (lo + hi) >> 1;
    build(2 * node, lo, mid);
    build(2 * node + 1, mid + 1, hi);
    pull(node, mid, hi);
  }
  function update(node, lo, hi, l, r, x) {
    if (l <= lo && hi <= r) return shift(node, x);
    push(node);
    const mid = (lo + hi) >> 1;
    if (l <= mid) update(2 * node, lo, mid, l, r, x);
    if (r > mid) update(2 * node + 1, mid + 1, hi, l, r, x);
    pull(node, mid, hi);
  }
  let hottest = 0, noted = 0;
  function walk(node, lo, hi, l, r) {
    if (l <= lo && hi <= r) {
      noted += beat(node, lo, hi, hottest);
      hottest = Math.max(hottest, top[node]);
      return;
    }
    push(node);
    const mid = (lo + hi) >> 1;
    if (l <= mid) walk(2 * node, lo, mid, l, r);
    if (r > mid) walk(2 * node + 1, mid + 1, hi, l, r);
  }
  build(1, 0, n - 1);
  const out = [];
  for (const op of ops) {
    if (op[0] === 1) {
      update(1, 0, n - 1, op[1] - 1, op[2] - 1, op[3]);
    } else {
      hottest = -Infinity;
      noted = 0;
      walk(1, 0, n - 1, op[1] - 1, op[2] - 1);
      out.push(noted);
    }
  }
  return out;
}

const n = data[0], q = data[1];
const temp = data.slice(2, 2 + n);
let at = 2 + n;
const ops = [];
for (let i = 0; i < q; i++) {
  const len = data[at] === 1 ? 4 : 3;
  ops.push(data.slice(at, at + len));
  at += len;
}
console.log(notedCounts(n, temp, ops).join("\n"));
