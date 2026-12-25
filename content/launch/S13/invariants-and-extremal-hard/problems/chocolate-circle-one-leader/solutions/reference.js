const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// edges: [u, v, w]. Return the kids of the circle in order, the leader first.
function circleWithLeader(n, k, edges) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of edges) {
    near[u].push([v, w]);
    near[v].push([u, w]);
  }
  const depth = new Int32Array(n + 1).fill(-1), parent = new Int32Array(n + 1);
  const total = new Int32Array(n + 1), pos = new Int32Array(n + 1);
  for (let root = 1; root <= n; root++) {
    if (depth[root] >= 0) continue;
    depth[root] = 0;
    const path = [root];
    while (path.length) {
      const v = path[path.length - 1];
      if (pos[v] < near[v].length) {
        const [u, w] = near[v][pos[v]++];
        if (depth[u] < 0) {
          depth[u] = depth[v] + 1;
          parent[u] = v;
          total[u] = (total[v] + w) % k;
          path.push(u);
        }
      } else {
        path.pop();
      }
    }
  }
  for (let v = 1; v <= n; v++) {
    const seen = new Map();
    for (const [u] of near[v]) {
      if (depth[u] > depth[v]) continue;
      if (seen.has(total[u])) {
        let a = seen.get(total[u]), b = u;
        if (depth[a] < depth[b]) [a, b] = [b, a];
        const circle = [v];
        for (; a !== b; a = parent[a]) circle.push(a);
        circle.push(b);
        return circle;
      }
      seen.set(total[u], u);
    }
  }
  return [];
}

const [n, m, k] = data;
const edges = [];
for (let i = 0; i < m; i++) edges.push([data[3 + 3 * i], data[4 + 3 * i], data[5 + 3 * i]]);
const circle = circleWithLeader(n, k, edges);
console.log(circle.length + "\n" + circle.join(" "));
