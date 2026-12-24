const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function makeHeap() {
  const a = [];
  return {
    get size() { return a.length; },
    push(d, v) {
      let i = a.length;
      a.push(null);
      while (i > 0 && a[(i - 1) >> 1][0] > d) {
        a[i] = a[(i - 1) >> 1];
        i = (i - 1) >> 1;
      }
      a[i] = [d, v];
    },
    pop() {
      const top = a[0];
      const last = a.pop();
      let i = 0;
      while (2 * i + 1 < a.length) {
        let c = 2 * i + 1;
        if (c + 1 < a.length && a[c + 1][0] < a[c][0]) c++;
        if (a[c][0] >= last[0]) break;
        a[i] = a[c];
        i = c;
      }
      if (a.length > 0) a[i] = last;
      return top;
    },
  };
}

// Each road is [u, v, time, toll]. Return the smallest toll level that arrives within limit, or -1.
function smallestPass(n, limit, roads) {
  const graph = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, t, toll] of roads) {
    graph[u].push([v, t, toll]);
    graph[v].push([u, t, toll]);
  }
  const onTime = (level) => {
    const dist = new Array(n + 1).fill(-1);
    const heap = makeHeap();
    dist[1] = 0;
    heap.push(0, 1);
    while (heap.size > 0) {
      const [d, u] = heap.pop();
      if (d > dist[u]) continue;
      for (const [v, t, toll] of graph[u]) {
        const nd = d + t;
        if (toll <= level && (dist[v] < 0 || nd < dist[v])) {
          dist[v] = nd;
          heap.push(nd, v);
        }
      }
    }
    return dist[n] >= 0 && dist[n] <= limit;
  };
  const tolls = roads.map((r) => r[3]).sort((a, b) => a - b);
  if (!onTime(tolls[tolls.length - 1])) return -1;
  let low = 0;
  let high = tolls.length - 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (onTime(tolls[mid])) high = mid;
    else low = mid + 1;
  }
  return tolls[low];
}

const [n, m, limit] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(3 + 4 * i, 7 + 4 * i));
console.log(smallestPass(n, limit, roads));
