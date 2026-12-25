const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i][j] is the cost of level j+1 for box i (0-based); a wall is [u, v, w] with boxes from 1.
function leastTrouble(n, k, d, p, walls) {
  const source = n * (k - 1);
  const sink = source + 1;
  const far = 1e14;
  const graph = Array.from({ length: sink + 1 }, () => []);
  const to = [];
  const cap = [];
  const arc = (a, b, forward, back = 0) => {
    graph[a].push(to.length);
    to.push(b);
    cap.push(forward);
    graph[b].push(to.length);
    to.push(a);
    cap.push(back);
  };
  for (let i = 0; i < n; i++) {
    const first = i * (k - 1);
    arc(source, first, p[i][0]);
    for (let j = 1; j < k - 1; j++) arc(first + j - 1, first + j, p[i][j], far);
    arc(first + k - 2, sink, p[i][k - 1]);
  }
  for (const [u, v, w] of walls) {
    const a = (u - 1) * (k - 1);
    const b = (v - 1) * (k - 1);
    for (let j = 0; j < k - 1; j++) arc(a + j, b + j, w, w);
    for (let j = 0; j < k - 1 - d; j++) {
      arc(a + j + d, b + j, far);
      arc(b + j + d, a + j, far);
    }
  }
  const dist = new Int32Array(sink + 1);
  const next = new Int32Array(sink + 1);
  const push = (v, most) => {
    if (v === sink) return most;
    for (; next[v] < graph[v].length; next[v]++) {
      const e = graph[v][next[v]];
      if (cap[e] <= 0 || dist[to[e]] !== dist[v] - 1) continue;
      const got = push(to[e], Math.min(most, cap[e]));
      if (got > 0) {
        cap[e] -= got;
        cap[e ^ 1] += got;
        return got;
      }
    }
    dist[v] = -1;
    return 0;
  };
  let total = 0;
  for (;;) {
    dist.fill(-1);
    next.fill(0);
    dist[sink] = 0;
    const queue = [sink];
    for (const v of queue)
      for (const e of graph[v])
        if (dist[to[e]] < 0 && cap[e ^ 1] > 0) {
          dist[to[e]] = dist[v] + 1;
          queue.push(to[e]);
        }
    if (dist[source] < 0) return total;
    for (let got = push(source, far); got > 0; got = push(source, far)) total += got;
  }
}

const [n, m, k, d] = data;
const p = [];
for (let i = 0; i < n; i++) p.push(data.slice(4 + i * k, 4 + (i + 1) * k));
const rest = 4 + n * k;
const walls = [];
for (let i = 0; i < m; i++) walls.push(data.slice(rest + 3 * i, rest + 3 * i + 3));
console.log(String(leastTrouble(n, k, d, p, walls)));
