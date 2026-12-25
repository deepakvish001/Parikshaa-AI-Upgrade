const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each event is [1, t, l, r, x], [2, t, l, r, v] or [3, t, l, r]. Return the answers in order.
function carTotals(n, flow, events) {
  let size = 1;
  while (size < n) size *= 2;
  const make = (value) => new Float64Array(2 * size).fill(value);
  const top = make(0), second = make(-1), many = make(1), width = make(1), debt = make(0);
  top.set(flow, size);
  const total = top.slice();
  const bigFlow = make(0), bigDebt = make(0), restFlow = make(0), restDebt = make(0);
  const pull = (x) => {
    const p = 2 * x, q = 2 * x + 1;
    total[x] = total[p] + total[q];
    debt[x] = debt[p] + debt[q];
    top[x] = Math.max(top[p], top[q]);
    many[x] = (top[p] === top[x] ? many[p] : 0) + (top[q] === top[x] ? many[q] : 0);
    second[x] = Math.max(top[p] === top[x] ? second[p] : top[p], top[q] === top[x] ? second[q] : top[q]);
  };
  const apply = (x, big, bigD, rest, restD) => {
    const others = width[x] - many[x];
    total[x] += big * many[x] + rest * others;
    debt[x] += bigD * many[x] + restD * others;
    top[x] += big;
    if (others > 0) second[x] += rest;
    bigFlow[x] += big;
    bigDebt[x] += bigD;
    restFlow[x] += rest;
    restDebt[x] += restD;
  };
  const push = (x) => {
    const best = Math.max(top[2 * x], top[2 * x + 1]);
    for (let c = 2 * x; c <= 2 * x + 1; c++) {
      if (top[c] === best) apply(c, bigFlow[x], bigDebt[x], restFlow[x], restDebt[x]);
      else apply(c, restFlow[x], restDebt[x], restFlow[x], restDebt[x]);
    }
    bigFlow[x] = bigDebt[x] = restFlow[x] = restDebt[x] = 0;
  };
  const cap = (x, lo, hi, l, r, limit, t) => {
    if (r < lo || hi < l || top[x] <= limit) return;
    if (l <= lo && hi <= r && second[x] < limit) {
      const drop = limit - top[x];
      apply(x, drop, drop * t, 0, 0);
      return;
    }
    push(x);
    const mid = (lo + hi) >> 1;
    cap(2 * x, lo, mid, l, r, limit, t);
    cap(2 * x + 1, mid + 1, hi, l, r, limit, t);
    pull(x);
  };
  const grow = (x, lo, hi, l, r, v, t) => {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
      apply(x, v, v * t, v, v * t);
      return;
    }
    push(x);
    const mid = (lo + hi) >> 1;
    grow(2 * x, lo, mid, l, r, v, t);
    grow(2 * x + 1, mid + 1, hi, l, r, v, t);
    pull(x);
  };
  const ask = (x, lo, hi, l, r, t) => {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) return total[x] * t - debt[x];
    push(x);
    const mid = (lo + hi) >> 1;
    return ask(2 * x, lo, mid, l, r, t) + ask(2 * x + 1, mid + 1, hi, l, r, t);
  };
  for (let x = size - 1; x > 0; x--) {
    width[x] = 2 * width[2 * x];
    pull(x);
  }
  const out = [];
  for (const [kind, t, l, r, value] of events) {
    if (kind === 1) cap(1, 1, size, l, r, value, t);
    else if (kind === 2) grow(1, 1, size, l, r, value, t);
    else out.push(ask(1, 1, size, l, r, t));
  }
  return out;
}

const [k, g, q] = data;
const n = k * g;
const flow = Array.from({ length: n }, (_, i) => data[3 + Math.floor(i / g)]);
let at = 3 + k;
const events = [];
for (let i = 0; i < q; i++) {
  const size = data[at] === 3 ? 4 : 5;
  events.push(data.slice(at, at + size));
  at += size;
}
console.log(carTotals(n, flow, events).join("\n"));
