const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function sweep(values, asks, out) {
  const keys = Array.from(new Set(values)).sort((a, b) => a - b);
  const size = keys.length;
  const cnt = new Float64Array(size + 1);
  const tot = new Float64Array(size + 1);
  const countUpto = (x) => {
    let low = 0;
    let high = size;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (keys[mid] <= x) low = mid + 1;
      else high = mid;
    }
    return low;
  };
  const change = (value, sign) => {
    for (let at = size - countUpto(value) + 1; at <= size; at += at & -at) {
      cnt[at] += sign;
      tot[at] += sign * value;
    }
  };
  const heap = [];
  const push = (v) => {
    let at = heap.length;
    heap.push(v);
    while (at > 0 && heap[(at - 1) >> 1] < v) {
      heap[at] = heap[(at - 1) >> 1];
      at = (at - 1) >> 1;
    }
    heap[at] = v;
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length === 0) return top;
    let p = 0;
    while (2 * p + 1 < heap.length) {
      let c = 2 * p + 1;
      if (c + 1 < heap.length && heap[c + 1] > heap[c]) c++;
      if (heap[c] <= last) break;
      heap[p] = heap[c];
      p = c;
    }
    heap[p] = last;
    return top;
  };
  let best = 0;
  for (let i = 0; i < values.length; i++) {
    const v = values[i];
    for (const [plan, x] of asks[i]) {
      let above = 0;
      let weight = 0;
      for (let at = size - countUpto(x); at > 0; at &= at - 1) {
        above += cnt[at];
        weight += tot[at];
      }
      out[plan] += best + weight - above * x;
    }
    push(v);
    change(v, 1);
    const top = pop();
    change(top, -1);
    best += top - v;
    if (i + 1 < values.length) {
      push(v);
      change(v, 1);
    }
  }
}

function pinnedCosts(h, plans) {
  const n = h.length;
  const before = h.map(() => []);
  const after = h.map(() => []);
  const out = plans.map(([k, x]) => Math.abs(h[k - 1] - x));
  plans.forEach(([k, x], j) => {
    before[k - 1].push([j, x]);
    after[n - k].push([j, -x]);
  });
  sweep(h, before, out);
  sweep(h.map((_, i) => -h[n - 1 - i]), after, out);
  return out;
}

const n = data[0];
const q = data[1];
const h = data.slice(2, n + 2);
const plans = [];
for (let j = 0; j < q; j++) plans.push([data[n + 2 + 2 * j], data[n + 3 + 2 * j]]);
console.log(pinnedCosts(h, plans).join("\n"));
