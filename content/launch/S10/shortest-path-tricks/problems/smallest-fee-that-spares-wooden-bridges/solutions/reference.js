const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mostBridges(n, adj, fee) {
  const cost = new Array(n + 1).fill(Infinity);
  const used = new Array(n + 1).fill(0);
  const heap = [[0, 0, 1]];
  const better = (a, b) => a[0] < b[0] || (a[0] === b[0] && a[1] > b[1]);
  cost[1] = 0;
  while (heap.length) {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      let i = 0;
      while (2 * i + 1 < heap.length) {
        let c = 2 * i + 1;
        if (c + 1 < heap.length && better(heap[c + 1], heap[c])) c++;
        if (!better(heap[c], last)) break;
        heap[i] = heap[c];
        i = c;
      }
      heap[i] = last;
    }
    const [c0, w0, u] = top;
    if (c0 !== cost[u] || w0 !== used[u]) continue;
    if (u === n) return w0;
    for (const [v, len, wood] of adj[u]) {
      const x = [c0 + len + fee * wood, w0 + wood, v];
      if (x[0] < cost[v] || (x[0] === cost[v] && x[1] > used[v])) {
        cost[v] = x[0];
        used[v] = x[1];
        let j = heap.length;
        heap.push(x);
        while (j && better(x, heap[(j - 1) >> 1])) {
          heap[j] = heap[(j - 1) >> 1];
          j = (j - 1) >> 1;
        }
        heap[j] = x;
      }
    }
  }
  return n + 1;
}

// roads holds [u, v, len, wood]. Return the smallest fee, or -1.
function smallestFee(n, roads, limit) {
  const adj = Array.from({ length: n + 1 }, () => []);
  let low = 0;
  let high = 1;
  for (const [u, v, len, wood] of roads) {
    adj[u].push([v, len, wood]);
    adj[v].push([u, len, wood]);
    high += len;
  }
  if (mostBridges(n, adj, high) > limit) return -1;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (mostBridges(n, adj, mid) <= limit) high = mid;
    else low = mid + 1;
  }
  return low;
}

const [n, m, limit] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(3 + 4 * i, 7 + 4 * i));
console.log(String(smallestFee(n, roads, limit)));
