const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads holds [u, v, w, t]. Return the least minutes or -1.
function quickestTrip(n, roads) {
  const out = Array.from({ length: n + 1 }, () => []);
  for (const r of roads) out[r[0]].push(r);
  const best = new Array(4 * (n + 1)).fill(Infinity);
  const heap = [];
  const push = (item) => {
    let i = heap.length;
    heap.push(item);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= item[0]) break;
      heap[i] = heap[p];
      i = p;
    }
    heap[i] = item;
  };
  const pop = () => {
    const top = heap[0];
    const x = heap.pop();
    if (heap.length) {
      let i = 0;
      while (2 * i + 1 < heap.length) {
        let c = 2 * i + 1;
        if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
        if (heap[c][0] >= x[0]) break;
        heap[i] = heap[c];
        i = c;
      }
      heap[i] = x;
    }
    return top;
  };
  best[4] = 0;
  push([0, 4]);
  while (heap.length) {
    const [d, state] = pop();
    const node = state >> 2;
    const used = (state >> 1) & 1;
    const last = state & 1;
    if (node === n) return d;
    if (d > best[state]) continue;
    for (const [, v, w, t] of out[node]) {
      const both = last & t;
      if (both && used) continue;
      const key = v * 4 + 2 * (used | both) + t;
      if (d + w < best[key]) {
        best[key] = d + w;
        push([d + w, key]);
      }
    }
  }
  return -1;
}

const n = data[0];
const m = data[1];
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(2 + 4 * i, 6 + 4 * i));
console.log(quickestTrip(n, roads));
