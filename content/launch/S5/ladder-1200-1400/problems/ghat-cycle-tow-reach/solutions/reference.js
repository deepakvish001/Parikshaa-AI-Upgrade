const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A small min-heap of numbers. Energies stay below 2^53, so Numbers are exact.
class MinHeap {
  constructor() { this.a = []; }
  get size() { return this.a.length; }
  push(x) {
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0 && a[(i - 1) >> 1] > a[i]) {
      const p = (i - 1) >> 1;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const top = a[0], last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < a.length && a[l] < a[m]) m = l;
        if (r < a.length && a[r] < a[m]) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
        i = m;
      }
    }
    return top;
  }
}

// Walk the road. Every climb first takes a tow; the k biggest climbs so far keep their tows
// (a min-heap of size k). When there are k + 1, the smallest one is paid with energy instead.
function furthestPoint(h, E, k) {
  const tows = new MinHeap();
  let left = E;
  for (let i = 0; i + 1 < h.length; i++) {
    const d = h[i + 1] - h[i];
    if (d <= 0) continue;
    tows.push(d);
    if (tows.size > k) {
      left -= tows.pop();
      if (left < 0) return i;
    }
  }
  return h.length - 1;
}

// Energy to reach the last point: every climb, minus the k biggest ones (they get the tows).
function leastEnergy(h, k) {
  const top = new MinHeap();
  let total = 0, kept = 0;
  for (let i = 0; i + 1 < h.length; i++) {
    const d = h[i + 1] - h[i];
    if (d <= 0) continue;
    total += d;
    top.push(d);
    kept += d;
    if (top.size > k) kept -= top.pop();
  }
  return total - kept;
}

const n = Number(data[0]), E = Number(data[1]), k = Number(data[2]);
const h = new Array(n);
for (let i = 0; i < n; i++) h[i] = Number(data[3 + i]);
console.log(furthestPoint(h, E, k) + " " + leastEnergy(h, k));
