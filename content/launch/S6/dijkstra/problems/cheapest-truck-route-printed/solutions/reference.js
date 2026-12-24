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

// Each road is [u, v, toll]. Return [total, 1, ..., n], or [] if there is no route.
function routeSheet(n, roads) {
  const graph = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of roads) {
    graph[u].push([v, w]);
    graph[v].push([u, w]);
  }
  const dist = new Array(n + 1).fill(-1);
  const hops = new Array(n + 1).fill(0);
  const came = new Array(n + 1).fill(0);
  const heap = makeHeap();
  dist[1] = 0;
  heap.push(0, 1);
  while (heap.size > 0) {
    const [d, u] = heap.pop();
    if (d > dist[u]) continue;
    for (const [v, w] of graph[u]) {
      const nd = d + w;
      if (dist[v] < 0 || nd < dist[v]) {
        dist[v] = nd;
        hops[v] = hops[u] + 1;
        came[v] = u;
        heap.push(nd, v);
      } else if (nd === dist[v] && (hops[u] + 1 < hops[v] || (hops[u] + 1 === hops[v] && u < came[v]))) {
        hops[v] = hops[u] + 1;
        came[v] = u;
      }
    }
  }
  if (dist[n] < 0) return [];
  const route = [n];
  while (route[route.length - 1] !== 1) route.push(came[route[route.length - 1]]);
  route.push(dist[n]);
  return route.reverse();
}

const [n, m] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(2 + 3 * i, 5 + 3 * i));
const answer = routeSheet(n, roads);
if (answer.length === 0) console.log(-1);
else console.log(answer[0] + "\n" + answer.slice(1).join(" "));
