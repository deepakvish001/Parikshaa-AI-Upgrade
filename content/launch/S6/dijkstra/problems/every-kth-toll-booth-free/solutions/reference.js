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

// Each highway is [u, v, toll]. Return the least money from city 1 to city n, or -1.
function cheapestWithCard(n, k, highways) {
  const graph = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of highways) {
    graph[u].push([v, w]);
    graph[v].push([u, w]);
  }
  const dist = new Array((n + 1) * k).fill(-1);
  const heap = makeHeap();
  dist[k] = 0;
  heap.push(0, k);
  while (heap.size > 0) {
    const [d, state] = heap.pop();
    if (d > dist[state]) continue;
    const u = Math.floor(state / k);
    const c = state % k;
    const step = (c + 1) % k;
    for (const [v, w] of graph[u]) {
      const nd = c === k - 1 ? d : d + w;
      const into = v * k + step;
      if (dist[into] < 0 || nd < dist[into]) {
        dist[into] = nd;
        heap.push(nd, into);
      }
    }
  }
  const reached = dist.slice(n * k).filter((x) => x >= 0);
  return reached.length ? Math.min(...reached) : -1;
}

const [n, m, k] = data;
const highways = [];
for (let i = 0; i < m; i++) highways.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(cheapestWithCard(n, k, highways));
