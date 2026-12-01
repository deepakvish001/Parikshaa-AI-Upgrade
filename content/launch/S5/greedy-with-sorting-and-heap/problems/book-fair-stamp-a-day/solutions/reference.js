const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A small min-heap of numbers. JavaScript has no priority queue.
class MinHeap {
  constructor() { this.a = []; }
  get size() { return this.a.length; }
  top() { return this.a[0]; }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p] <= a[i]) break;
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
        if (l < a.length && a[l] < a[b]) b = l;
        if (r < a.length && a[r] < a[b]) b = r;
        if (b === i) break;
        [a[b], a[i]] = [a[i], a[b]];
        i = b;
      }
    }
    return top;
  }
}

// Walk the days in order; each day visit the open stall that closes first.
// Days stay below 2^53, so plain Numbers are exact.
function mostStamps(starts, ends) {
  const n = starts.length;
  const order = Array.from({ length: n }, (_, j) => j).sort((a, b) => starts[a] - starts[b]);
  const openEnds = new MinHeap();
  let i = 0, day = 0, stamps = 0;
  while (i < n || openEnds.size > 0) {
    if (openEnds.size === 0 && i < n && day < starts[order[i]]) day = starts[order[i]];
    while (i < n && starts[order[i]] <= day) openEnds.push(ends[order[i++]]);
    while (openEnds.size > 0 && openEnds.top() < day) openEnds.pop();
    if (openEnds.size > 0) {
      openEnds.pop();
      stamps++;
      day++;
    }
  }
  return stamps;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const starts = new Array(n), ends = new Array(n);
  for (let j = 0; j < n; j++) {
    starts[j] = Number(data[pos++]);
    ends[j] = Number(data[pos++]);
  }
  out.push(String(mostStamps(starts, ends)));
}
process.stdout.write(out.join("\n") + "\n");
