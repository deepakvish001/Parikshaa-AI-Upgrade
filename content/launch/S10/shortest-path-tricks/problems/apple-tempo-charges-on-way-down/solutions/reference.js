const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// height[0] is village 1. roads holds [u, v, len]. Return n values.
function leastCharge(n, capacity, height, roads) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, len] of roads) {
    adj[u - 1].push([v - 1, len]);
    adj[v - 1].push([u - 1, len]);
  }
  const none = capacity + 1;
  const need = new Array(n).fill(none);
  need[n - 1] = 0;
  const heap = [[height[n - 1], n - 1]];
  while (heap.length) {
    const [key, v] = heap[0];
    const last = heap.pop();
    if (heap.length) {
      let i = 0;
      while (2 * i + 1 < heap.length) {
        let c = 2 * i + 1;
        if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
        if (heap[c][0] >= last[0]) break;
        heap[i] = heap[c];
        i = c;
      }
      heap[i] = last;
    }
    if (key !== need[v] + height[v]) continue;
    for (const [u, len] of adj[v]) {
      const value = Math.max(0, len + height[v] - height[u] + need[v]);
      if (value < need[u]) {
        need[u] = value;
        const x = [value + height[u], u];
        let j = heap.length;
        heap.push(x);
        while (j && x[0] < heap[(j - 1) >> 1][0]) {
          heap[j] = heap[(j - 1) >> 1];
          j = (j - 1) >> 1;
        }
        heap[j] = x;
      }
    }
  }
  return need.map((x) => (x === none ? -1 : x));
}

const [n, m, capacity] = data;
const height = data.slice(3, 3 + n);
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(3 + n + 3 * i, 6 + n + 3 * i));
console.log(leastCharge(n, capacity, height, roads).join(" "));
