const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads holds [u, v, len, view]. Return the largest score, or -1.
function bestView(n, roads) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, len, view] of roads) {
    adj[u].push([v, len, view]);
    adj[v].push([u, len, view]);
  }
  const far = new Array(n + 1).fill(Infinity);
  const heap = [[0, 1]];
  const order = [];
  far[1] = 0;
  while (heap.length) {
    const [d, u] = heap[0];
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
    if (d !== far[u]) continue;
    order.push(u);
    for (const [v, len] of adj[u]) {
      if (d + len < far[v]) {
        far[v] = d + len;
        const x = [far[v], v];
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
  if (far[n] === Infinity) return -1;
  const tight = [];
  for (const u of order)
    for (const [v, len, view] of adj[u]) if (far[u] + len === far[v]) tight.push([u, v, view]);
  const scores = tight.map((e) => e[2]).sort((a, b) => a - b);
  let low = 0;
  let high = scores.length - 1;
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    const total = new Array(n + 1).fill(-n);
    total[1] = 0;
    for (const [u, v, view] of tight) total[v] = Math.max(total[v], total[u] + (view >= scores[mid] ? 1 : -1));
    if (total[n] >= 0) low = mid;
    else high = mid - 1;
  }
  return scores[low];
}

const [n, m] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(2 + 4 * i, 6 + 4 * i));
console.log(bestView(n, roads));
