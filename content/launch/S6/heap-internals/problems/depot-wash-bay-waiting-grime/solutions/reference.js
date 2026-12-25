const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const before = (a, b) => a[0] !== b[0] ? a[0] < b[0] : a[1] < b[1];
// Return the bus taken at every event with g = 0 (0 if none waits).
function washOrder(t, g) {
  const heap = [], washed = [];
  let buses = 0;
  for (let e = 0; e < t.length; e++) {
    if (g[e] > 0) {
      const item = [t[e] - g[e], ++buses];
      let i = heap.length;
      heap.push(item);
      while (i > 0 && before(item, heap[(i - 1) >> 1])) {
        heap[i] = heap[(i - 1) >> 1];
        i = (i - 1) >> 1;
      }
      heap[i] = item;
    } else if (heap.length) {
      washed.push(heap[0][1]);
      const last = heap.pop();
      if (heap.length) {
        let i = 0;
        while (2 * i + 1 < heap.length) {
          let c = 2 * i + 1;
          if (c + 1 < heap.length && before(heap[c + 1], heap[c])) c++;
          if (!before(heap[c], last)) break;
          heap[i] = heap[c];
          i = c;
        }
        heap[i] = last;
      }
    } else {
      washed.push(0);
    }
  }
  return washed;
}

const t = [], g = [];
for (let i = 0; i < data[0]; i++) {
  t.push(data[1 + 2 * i]);
  g.push(data[2 + 2 * i]);
}
console.log(washOrder(t, g).join(" "));
