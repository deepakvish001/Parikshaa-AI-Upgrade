const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each step is [1, l, r, x], [2, l, r, v] or [3, l, r]. Return the answers in order.
function speedBoards(n, limit, steps) {
  let size = 1;
  while (size < n) size *= 2;
  const top = new Float64Array(2 * size);
  top.set(limit, size);
  const first = top.slice(), last = top.slice();
  const second = new Float64Array(2 * size).fill(-1);
  const big = new Float64Array(2 * size), rest = new Float64Array(2 * size);
  const changes = new Int32Array(2 * size);
  const pull = (x) => {
    const p = 2 * x, q = 2 * x + 1;
    first[x] = first[p];
    last[x] = last[q];
    changes[x] = changes[p] + changes[q] + (last[p] !== first[q] ? 1 : 0);
    top[x] = Math.max(top[p], top[q]);
    second[x] = Math.max(top[p] === top[x] ? second[p] : top[p], top[q] === top[x] ? second[q] : top[q]);
  };
  const apply = (x, up, other) => {
    first[x] += first[x] === top[x] ? up : other;
    last[x] += last[x] === top[x] ? up : other;
    top[x] += up;
    if (second[x] >= 0) second[x] += other;
    big[x] += up;
    rest[x] += other;
  };
  const push = (x) => {
    const best = Math.max(top[2 * x], top[2 * x + 1]);
    for (let c = 2 * x; c <= 2 * x + 1; c++) apply(c, top[c] === best ? big[x] : rest[x], rest[x]);
    big[x] = rest[x] = 0;
  };
  const cap = (x, lo, hi, l, r, value) => {
    if (r < lo || hi < l || top[x] <= value) return;
    if (l <= lo && hi <= r && second[x] < value) {
      apply(x, value - top[x], 0);
      return;
    }
    push(x);
    const mid = (lo + hi) >> 1;
    cap(2 * x, lo, mid, l, r, value);
    cap(2 * x + 1, mid + 1, hi, l, r, value);
    pull(x);
  };
  const lift = (x, lo, hi, l, r, value) => {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
      apply(x, value, value);
      return;
    }
    push(x);
    const mid = (lo + hi) >> 1;
    lift(2 * x, lo, mid, l, r, value);
    lift(2 * x + 1, mid + 1, hi, l, r, value);
    pull(x);
  };
  let before = -1;
  // Walks the range from left to right; before is the limit just before the block, or -1.
  const ask = (x, lo, hi, l, r) => {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) {
      const boards = changes[x] + (first[x] !== before ? 1 : 0);
      before = last[x];
      return boards;
    }
    push(x);
    const mid = (lo + hi) >> 1;
    const left = ask(2 * x, lo, mid, l, r);
    return left + ask(2 * x + 1, mid + 1, hi, l, r);
  };
  for (let x = size - 1; x > 0; x--) pull(x);
  const out = [];
  for (const [kind, l, r, value] of steps) {
    if (kind === 1) {
      cap(1, 1, size, l, r, value);
    } else if (kind === 2) {
      lift(1, 1, size, l, r, value);
    } else {
      before = -1;
      out.push(ask(1, 1, size, l, r));
    }
  }
  return out;
}

const [k, g, q] = data;
const n = k * g;
const limit = Array.from({ length: n }, (_, i) => data[3 + Math.floor(i / g)]);
let at = 3 + k;
const steps = [];
for (let i = 0; i < q; i++) {
  const size = data[at] === 3 ? 3 : 4;
  steps.push(data.slice(at, at + size));
  at += size;
}
console.log(speedBoards(n, limit, steps).join("\n"));
