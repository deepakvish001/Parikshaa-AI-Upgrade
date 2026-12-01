const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A min-heap of entries [difference, left, right], ordered by difference, then by left.
class Heap {
  constructor() { this.a = []; }
  less(x, y) { return x[0] !== y[0] ? x[0] < y[0] : x[1] < y[1]; }
  push(x) {
    const a = this.a;
    a.push(x);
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
    const top = a[0], last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < a.length && this.less(a[l], a[m])) m = l;
        if (r < a.length && this.less(a[r], a[m])) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
        i = m;
      }
    }
    return top;
  }
}

// The row is a doubly linked list (prv / nxt). A heap entry is stale once one of its two students
// has left; it is skipped when popped.
function partnerPairs(h) {
  const n = h.length;
  const prv = new Int32Array(n), nxt = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    prv[i] = i - 1;
    nxt[i] = i + 1 < n ? i + 1 : -1;
  }
  const alive = new Uint8Array(n).fill(1);
  const heap = new Heap();
  for (let i = 0; i + 1 < n; i++) heap.push([Math.abs(h[i + 1] - h[i]), i, i + 1]);
  let leftInRow = n;
  const pairs = [];
  while (leftInRow >= 2) {
    const [, l, r] = heap.pop();
    if (!(alive[l] && alive[r])) continue;
    pairs.push([l + 1, r + 1]);
    alive[l] = alive[r] = 0;
    leftInRow -= 2;
    const p = prv[l], q = nxt[r];
    if (p !== -1) nxt[p] = q;
    if (q !== -1) prv[q] = p;
    if (p !== -1 && q !== -1) heap.push([Math.abs(h[q] - h[p]), p, q]);
  }
  return pairs;
}

const n = Number(data[0]);
const h = new Array(n);
for (let i = 0; i < n; i++) h[i] = Number(data[1 + i]);
process.stdout.write(partnerPairs(h).map((p) => p[0] + " " + p[1] + "\n").join(""));
