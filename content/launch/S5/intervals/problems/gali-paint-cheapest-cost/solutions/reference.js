const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A small binary min-heap of [c, r], ordered by c then r.
class MinHeap {
  constructor() {
    this.a = [];
  }
  less(x, y) {
    return x[0] < y[0] || (x[0] === y[0] && x[1] < y[1]);
  }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.less(a[i], a[p])) break;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const last = a.pop();
    if (a.length === 0) return;
    a[0] = last;
    let i = 0;
    for (;;) {
      let s = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      if (l < a.length && this.less(a[l], a[s])) s = l;
      if (r < a.length && this.less(a[r], a[s])) s = r;
      if (s === i) break;
      [a[i], a[s]] = [a[s], a[i]];
      i = s;
    }
  }
  top() {
    return this.a[0];
  }
  size() {
    return this.a.length;
  }
}

// offers: [l, r, c]; returns the cheapest cost to paint [0, length), or -1 if some metre has no offer.
// The total is at most 10^10, well below 2^53, so a Number is exact.
function cheapestPaint(length, offers) {
  offers.sort((p, q) => p[0] - q[0]);
  const heap = new MinHeap();
  let i = 0;
  let x = 0;
  let total = 0;
  while (x < length) {
    while (i < offers.length && offers[i][0] <= x) {
      heap.push([offers[i][2], offers[i][1]]);
      i++;
    }
    while (heap.size() > 0 && heap.top()[1] <= x) heap.pop(); // ended at or before x
    if (heap.size() === 0) return -1; // nobody can paint metre x
    const [c, r] = heap.top();
    let nxt = Math.min(r, length);
    if (i < offers.length) nxt = Math.min(nxt, offers[i][0]);
    total += c * (nxt - x);
    x = nxt;
  }
  return total;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const length = Number(data[pos++]);
  const n = Number(data[pos++]);
  const offers = [];
  for (let i = 0; i < n; i++, pos += 3) offers.push([Number(data[pos]), Number(data[pos + 1]), Number(data[pos + 2])]);
  out.push(String(cheapestPaint(length, offers)));
}
process.stdout.write(out.join("\n") + "\n");
