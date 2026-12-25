const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function addEdge(g, u, v, cap, cost) {
  g[u].push([v, cap, cost, g[v].length]);
  g[v].push([u, 0, -cost, g[u].length - 1]);
}

function augment(g, s, t, limit = Infinity) {
  const dist = new Array(g.length).fill(Infinity);
  const back = new Array(g.length).fill(null);
  const waiting = new Array(g.length).fill(false);
  const queue = [s];
  dist[s] = 0;
  for (let at = 0; at < queue.length; at++) {
    const u = queue[at];
    waiting[u] = false;
    for (const e of g[u]) {
      const v = e[0];
      if (e[1] > 0 && dist[u] + e[2] < dist[v]) {
        dist[v] = dist[u] + e[2];
        back[v] = e;
        if (!waiting[v]) { waiting[v] = true; queue.push(v); }
      }
    }
  }
  if (dist[t] >= limit) return [0, 0];
  let push = Infinity;
  for (let v = t; v !== s; v = g[v][back[v][3]][0]) push = Math.min(push, back[v][1]);
  for (let v = t; v !== s; v = g[v][back[v][3]][0]) {
    back[v][1] -= push;
    g[v][back[v][3]][1] += push;
  }
  return [push, dist[t]];
}

// g[i][j] is the brightness of tile (i, j).
function bestMats(r, c, k, g) {
  const s = r * c, t = s + 1;
  const graph = Array.from({ length: r * c + 2 }, () => []);
  for (let i = 0; i < r; i++)
    for (let j = 0; j < c; j++) {
      const here = i * c + j;
      if ((i + j) % 2) { addEdge(graph, here, t, 1, 0); continue; }
      addEdge(graph, s, here, 1, 0);
      for (const [x, y] of [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]])
        if (x >= 0 && x < r && y >= 0 && y < c) addEdge(graph, here, x * c + y, 1, -Math.abs(g[i][j] - g[x][y]));
    }
  let total = 0;
  for (let mat = 1; mat <= k; mat++) {
    const [units, cost] = augment(graph, s, t);
    if (units === 0) return -1;
    total -= cost;
  }
  return total;
}

const [r, c, k] = data;
const g = [];
for (let i = 0; i < r; i++) g.push(data.slice(3 + i * c, 3 + (i + 1) * c));
console.log(bestMats(r, c, k, g));
