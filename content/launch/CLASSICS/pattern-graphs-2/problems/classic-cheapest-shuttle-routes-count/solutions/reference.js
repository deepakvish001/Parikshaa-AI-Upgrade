const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A small binary heap of [distance, venue].
function push(heap, item) {
  let i = heap.length;
  heap.push(item);
  while (i > 0) {
    const up = (i - 1) >> 1;
    if (heap[up][0] <= item[0]) break;
    heap[i] = heap[up];
    i = up;
  }
  heap[i] = item;
}

function pop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length === 0) return top;
  let i = 0;
  for (;;) {
    let child = 2 * i + 1;
    if (child >= heap.length) break;
    if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) child++;
    if (heap[child][0] >= last[0]) break;
    heap[i] = heap[child];
    i = child;
  }
  heap[i] = last;
  return top;
}

// Each road is [u, v, t]. Return the number of fastest routes from 1 to n, mod 1000000007.
function countRoutes(n, roads) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, t] of roads) {
    near[u].push([v, t]);
    near[v].push([u, t]);
  }
  const best = new Array(n + 1).fill(Infinity);
  const ways = new Array(n + 1).fill(0);
  best[1] = 0;
  ways[1] = 1;
  const heap = [[0, 1]];
  while (heap.length > 0) {
    const [d, u] = pop(heap);
    if (d > best[u]) continue;
    for (const [v, t] of near[u]) {
      const total = d + t;
      if (total < best[v]) {
        best[v] = total;
        ways[v] = ways[u];
        push(heap, [total, v]);
      } else if (total === best[v]) {
        ways[v] = (ways[v] + ways[u]) % 1000000007;
      }
    }
  }
  return ways[n];
}

const [n, m] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push([data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]]);
console.log(countRoutes(n, roads));
