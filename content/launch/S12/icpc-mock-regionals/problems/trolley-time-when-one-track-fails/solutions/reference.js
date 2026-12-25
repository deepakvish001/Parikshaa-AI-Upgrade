const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function detourTimes(n, edges) {
  const m = edges.length;
  const near = Array.from({ length: n + 1 }, () => []);
  edges.forEach(([u, v], i) => {
    near[u].push([v, i]);
    near[v].push([u, i]);
  });
  const dijkstra = (source) => {
    const dist = new Array(n + 1).fill(-1);
    const parent = new Int32Array(n + 1);
    const via = new Int32Array(n + 1);
    const order = [];
    const heap = [[0, source, 0, -1]];
    const push = (item) => {
      let at = heap.length;
      heap.push(item);
      while (at > 0 && heap[(at - 1) >> 1][0] > item[0]) {
        heap[at] = heap[(at - 1) >> 1];
        at = (at - 1) >> 1;
      }
      heap[at] = item;
    };
    const pop = () => {
      const top = heap[0];
      const last = heap.pop();
      let v = 0;
      while (2 * v + 1 < heap.length) {
        let c = 2 * v + 1;
        if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
        if (heap[c][0] >= last[0]) break;
        heap[v] = heap[c];
        v = c;
      }
      if (heap.length) heap[v] = last;
      return top;
    };
    while (heap.length) {
      const [d, x, p, e] = pop();
      if (dist[x] >= 0) continue;
      dist[x] = d;
      parent[x] = p;
      via[x] = e;
      order.push(x);
      for (const [y, i] of near[x]) if (dist[y] < 0) push([d + edges[i][2], y, x, i]);
    }
    return { dist, parent, via, order };
  };
  const a = dijkstra(1);
  if (a.dist[n] < 0) return new Array(m).fill(-1);
  const b = dijkstra(n);
  const path = [n];
  while (path[path.length - 1] !== 1) path.push(a.parent[path[path.length - 1]]);
  path.reverse();
  const steps = path.length - 1;
  const onPath = new Uint8Array(m);
  for (let i = 1; i <= steps; i++) onPath[a.via[path[i]]] = 1;
  const from = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(n + 1).fill(-1);
  path.forEach((x, i) => {
    from[x] = i;
    to[x] = i;
  });
  for (const x of a.order) if (from[x] < 0) from[x] = from[a.parent[x]];
  for (const x of b.order) if (to[x] < 0) to[x] = to[b.parent[x]];
  const found = [];
  edges.forEach(([u, v, w], i) => {
    if (onPath[i] || a.dist[u] < 0) return;
    if (from[u] < to[v]) found.push([a.dist[u] + w + b.dist[v], from[u], to[v]]);
    if (from[v] < to[u]) found.push([a.dist[v] + w + b.dist[u], from[v], to[u]]);
  });
  found.sort((x, y) => x[0] - y[0]);
  const nxt = Array.from({ length: steps + 1 }, (_, i) => i);
  const best = new Array(steps).fill(-1);
  for (const [value, low, high] of found) {
    let i = low;
    for (;;) {
      while (nxt[i] !== i) {
        nxt[i] = nxt[nxt[i]];
        i = nxt[i];
      }
      if (i >= high) break;
      best[i] = value;
      nxt[i] = i + 1;
    }
  }
  const answer = new Array(m).fill(a.dist[n]);
  for (let i = 1; i <= steps; i++) answer[a.via[path[i]]] = best[i - 1];
  return answer;
}

const [n, m] = data;
const edges = [];
for (let i = 0; i < m; i++) edges.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(detourTimes(n, edges).join(" "));
