const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each order is [1, l, r, x], [2, p, c] or [3, l, r, d]. Return the answers in order.
function commonTicks(n, cycle, orders) {
  let size = 1;
  while (size < n) size *= 2;
  const top = new Int32Array(2 * size).fill(-1);
  top.set(cycle, size);
  const second = new Int32Array(2 * size).fill(-1);
  const step = new Int32Array(2 * size);
  const common = (a, b) => {
    while (b !== 0) [a, b] = [b, a % b];
    return a;
  };
  const add = (x, c) => {
    if (c < 0 || c === top[x]) return;
    if (second[x] >= 0) step[x] = common(step[x], Math.abs(c - second[x]));
    if (c > second[x]) second[x] = c;
  };
  const pull = (x) => {
    const p = 2 * x, q = 2 * x + 1;
    top[x] = Math.max(top[p], top[q]);
    second[x] = -1;
    step[x] = common(step[p], step[q]);
    add(x, top[p]);
    add(x, second[p]);
    add(x, top[q]);
    add(x, second[q]);
  };
  const push = (x) => {
    top[2 * x] = Math.min(top[2 * x], top[x]);
    top[2 * x + 1] = Math.min(top[2 * x + 1], top[x]);
  };
  const cut = (x, lo, hi, l, r, limit) => {
    if (r < lo || hi < l || top[x] <= limit) return;
    if (l <= lo && hi <= r && second[x] < limit) {
      top[x] = limit;
      return;
    }
    push(x);
    const mid = (lo + hi) >> 1;
    cut(2 * x, lo, mid, l, r, limit);
    cut(2 * x + 1, mid + 1, hi, l, r, limit);
    pull(x);
  };
  const replace = (x, lo, hi, p, c) => {
    if (lo === hi) {
      top[x] = c;
      return;
    }
    push(x);
    const mid = (lo + hi) >> 1;
    if (p <= mid) replace(2 * x, lo, mid, p, c);
    else replace(2 * x + 1, mid + 1, hi, p, c);
    pull(x);
  };
  const ask = (x, lo, hi, l, r, d) => {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) {
      const tick = top[x] + d;
      return second[x] < 0 ? tick : common(common(tick, second[x] + d), step[x]);
    }
    push(x);
    const mid = (lo + hi) >> 1;
    return common(ask(2 * x, lo, mid, l, r, d), ask(2 * x + 1, mid + 1, hi, l, r, d));
  };
  for (let x = size - 1; x > 0; x--) pull(x);
  const out = [];
  for (const [kind, a, b, c] of orders) {
    if (kind === 1) cut(1, 1, size, a, b, c);
    else if (kind === 2) replace(1, 1, size, a, b);
    else out.push(ask(1, 1, size, a, b, c));
  }
  return out;
}

const [n, k, q] = data;
const cycle = Array.from({ length: n }, (_, i) => data[3 + (i % k)]);
let at = 3 + k;
const orders = [];
for (let i = 0; i < q; i++) {
  const size = data[at] === 2 ? 3 : 4;
  orders.push(data.slice(at, at + size));
  at += size;
}
console.log(commonTicks(n, cycle, orders).join("\n"));
