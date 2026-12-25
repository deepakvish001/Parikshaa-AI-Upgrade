const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads holds [u, v, w]. Return the guaranteed time, or -1.
function guaranteedTime(n, closures, roads) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of roads) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  const layers = [];
  for (let k = 0; k <= closures; k++) {
    const floor = new Array(n + 1).fill(0);
    const value = new Array(n + 1).fill(Infinity);
    for (let u = 1; u < n; u++) {
      if (adj[u].length <= k) {
        floor[u] = Infinity;
        continue;
      }
      for (let j = 1; j <= k; j++) {
        const lower = layers[k - j];
        const choices = Float64Array.from(adj[u], ([v, w]) => w + lower[v]).sort();
        floor[u] = Math.max(floor[u], choices[j]);
      }
    }
    value[n] = 0;
    const heap = [[0, n]];
    while (heap.length) {
      const [d, v] = heap[0];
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
      if (d !== value[v]) continue;
      for (const [u, w] of adj[v]) {
        const time = Math.max(floor[u], d + w);
        if (time >= value[u]) continue;
        value[u] = time;
        let j = heap.length;
        heap.push(null);
        while (j && time < heap[(j - 1) >> 1][0]) {
          heap[j] = heap[(j - 1) >> 1];
          j = (j - 1) >> 1;
        }
        heap[j] = [time, u];
      }
    }
    layers.push(value);
  }
  return layers[closures][1] === Infinity ? -1 : layers[closures][1];
}

const [n, m, closures] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(String(guaranteedTime(n, closures, roads)));
