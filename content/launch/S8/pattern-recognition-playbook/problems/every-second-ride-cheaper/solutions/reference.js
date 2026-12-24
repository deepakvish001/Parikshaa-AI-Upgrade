const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, item) {
  let i = heap.length;
  heap.push(item);
  while (i > 0 && heap[(i - 1) >> 1][0] > item[0]) {
    heap[i] = heap[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  heap[i] = item;
}

function pop(heap) {
  const top = heap[0], last = heap.pop();
  if (heap.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let c = 2 * i + 1;
    if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
    if (heap[c][0] >= last[0]) break;
    heap[i] = heap[c];
    i = c;
  }
  heap[i] = last;
  return top;
}

function cheapestTrip(n, D, a, b, f) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < a.length; i++) {
    near[a[i]].push([b[i], f[i]]);
    near[b[i]].push([a[i], f[i]]);
  }
  const best = new Array(2 * n + 2).fill(Infinity);
  best[2] = 0;
  const heap = [[0, 2]];
  while (heap.length > 0) {
    const [cost, state] = pop(heap);
    if (cost > best[state]) continue;
    const stop = state >> 1, odd = state & 1;
    if (stop === n) return cost;
    for (const [to, fare] of near[stop]) {
      const price = cost + (odd ? Math.max(0, fare - D) : fare);
      const nxt = 2 * to + 1 - odd;
      if (price < best[nxt]) {
        best[nxt] = price;
        push(heap, [price, nxt]);
      }
    }
  }
  return -1;
}

const [n, m, D] = data;
const col = (k) => Array.from({ length: m }, (_, i) => data[3 + 3 * i + k]);
console.log(String(cheapestTrip(n, D, col(0), col(1), col(2))));
