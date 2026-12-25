const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Ponds are 1..n. Return [smallest, largest] for pond 1, or null when there is no way.
function pondRange(n, a, low, high, edges) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    near[u].push(v);
    near[v].push(u);
  }
  const parent = new Array(n + 1).fill(0), order = [1];
  for (let k = 0; k < order.length; k++) {
    const u = order[k];
    for (const v of near[u]) {
      if (v !== parent[u]) {
        parent[v] = u;
        order.push(v);
      }
    }
  }
  const inLeast = new Array(n + 1).fill(0), inMost = inLeast.slice(), outLeast = inLeast.slice(), outMost = inLeast.slice();
  for (let k = n - 1; k >= 0; k--) {
    const v = order[k];
    if (outLeast[v] > a[v] || inLeast[v] > high[v]) return null;
    const out = Math.min(a[v], outMost[v]);
    if (v === 1) {
      const smallest = Math.max(low[v], a[v] + inLeast[v] - out);
      const largest = Math.min(high[v], a[v] + inMost[v] - outLeast[v]);
      return smallest <= largest ? [smallest, largest] : null;
    }
    const least = a[v] + inLeast[v] - out - high[v];
    const most = a[v] - outLeast[v] + Math.min(0, inMost[v] - low[v]);
    const p = parent[v];
    inLeast[p] += Math.max(0, least);
    inMost[p] += Math.max(0, most);
    outLeast[p] += Math.max(0, -most);
    outMost[p] += Math.max(0, -least);
  }
  return null;
}

const n = data[0];
const a = [0], low = [0], high = [0], edges = [];
for (let i = 0; i < n; i++) {
  a.push(data[1 + 3 * i]);
  low.push(data[2 + 3 * i]);
  high.push(data[3 + 3 * i]);
}
for (let k = 1 + 3 * n; k < data.length; k += 2) edges.push([data[k], data[k + 1]]);
const answer = pondRange(n, a, low, high, edges);
console.log(answer === null ? "-1" : answer.join(" "));
