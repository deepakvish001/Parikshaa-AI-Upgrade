const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A small min-heap of numbers. JavaScript has no priority queue.
class MinHeap {
  constructor() { this.a = []; }
  get size() { return this.a.length; }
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

// Every climb takes a rope for now; when climbs outnumber ropes, pay the smallest roped one.
// Energy stays below 2^53 (at most 10^14), so plain Numbers are exact.
function farthestCamp(h, ropes, energy) {
  const roped = new MinHeap();
  for (let i = 0; i + 1 < h.length; i++) {
    const d = h[i + 1] - h[i];
    if (d <= 0) continue;
    roped.push(d);
    if (roped.size > ropes) {
      energy -= roped.pop();
      if (energy < 0) return i;
    }
  }
  return h.length - 1;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]), k = Number(data[pos++]), e = Number(data[pos++]);
  const h = new Array(n);
  for (let j = 0; j < n; j++) h[j] = Number(data[pos++]);
  out.push(String(farthestCamp(h, k, e)));
}
process.stdout.write(out.join("\n") + "\n");
