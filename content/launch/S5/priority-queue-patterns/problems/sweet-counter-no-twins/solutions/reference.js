const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// Returns the row of kinds (from 1), or null if no good row exists.
function arrangeRow(c) {
  const n = c.length;
  const left = c.slice();
  // A heap of kinds: more plates left first, then the smaller kind number. A kind's count is
  // changed only while it is outside the heap.
  const better = (x, y) => (left[x] !== left[y] ? left[x] > left[y] : x < y);
  const heap = [];
  const push = (x) => {
    heap.push(x);
    let i = heap.length - 1;
    while (i > 0) {
      const q = (i - 1) >> 1;
      if (!better(heap[i], heap[q])) break;
      [heap[i], heap[q]] = [heap[q], heap[i]];
      i = q;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < heap.length && better(heap[l], heap[best])) best = l;
        if (r < heap.length && better(heap[r], heap[best])) best = r;
        if (best === i) break;
        [heap[i], heap[best]] = [heap[best], heap[i]];
        i = best;
      }
    }
    return top;
  };
  for (let k = 0; k < n; k++) push(k);
  const row = [];
  let prev = -1;
  while (heap.length > 0) {
    let k = pop();
    if (k === prev) {
      if (heap.length === 0) return null; // only that kind is left
      const second = pop();
      push(k);
      k = second;
    }
    row.push(k + 1);
    left[k]--;
    if (left[k] > 0) push(k);
    prev = k;
  }
  return row;
}

const n = data[0];
const row = arrangeRow(data.slice(1, 1 + n));
process.stdout.write((row === null ? "-1" : row.join(" ")) + "\n");
