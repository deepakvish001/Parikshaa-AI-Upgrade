const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A small max-heap of numbers. JavaScript has no priority queue.
class MaxHeap {
  constructor() { this.a = []; }
  top() { return this.a[0]; }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p] >= a[i]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let b = i;
        if (l < a.length && a[l] > a[b]) b = l;
        if (r < a.length && a[r] > a[b]) b = r;
        if (b === i) break;
        [a[b], a[i]] = [a[i], a[b]];
        i = b;
      }
    }
    return top;
  }
}

// Push each height; if the highest level is above it, pay the gap and replace that level by it.
// The cost stays below 2^53 (at most 10^11), so plain Numbers are exact.
function cheapestCost(a) {
  const heap = new MaxHeap();
  let cost = 0;
  for (const x of a) {
    heap.push(x);
    if (heap.top() > x) {
      cost += heap.top() - x;
      heap.pop();
      heap.push(x);
    }
  }
  return cost;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const a = new Array(n);
  for (let j = 0; j < n; j++) a[j] = Number(data[pos++]);
  out.push(String(cheapestCost(a)));
}
process.stdout.write(out.join("\n") + "\n");
