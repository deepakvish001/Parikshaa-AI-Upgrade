const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A max-heap of numbers. JavaScript has no built-in priority queue.
class MaxHeap {
  constructor() {
    this.a = [];
  }
  size() {
    return this.a.length;
  }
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
        const l = 2 * i + 1;
        const r = l + 1;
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

// reach = the farthest km the bus can get to with the diesel taken so far (all values stay below 2^53).
function fewestStops(dist, fuel, xs, gs) {
  let reach = fuel;
  const heap = new MaxHeap();
  let stops = 0;
  let i = 0;
  while (reach < dist) {
    while (i < xs.length && xs[i] <= reach) {
      heap.push(gs[i]);
      i++;
    }
    if (heap.size() === 0) return -1;
    reach += heap.pop();
    stops++;
  }
  return stops;
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos]);
  const dist = Number(data[pos + 1]);
  const fuel = Number(data[pos + 2]);
  pos += 3;
  const xs = new Array(n);
  const gs = new Array(n);
  for (let i = 0; i < n; i++) {
    xs[i] = Number(data[pos]);
    gs[i] = Number(data[pos + 1]);
    pos += 2;
  }
  out.push(String(fewestStops(dist, fuel, xs, gs)));
}
process.stdout.write(out.join("\n") + "\n");
