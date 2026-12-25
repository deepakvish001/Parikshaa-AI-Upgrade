const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function darkRooms(n, generators, lines) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const g of generators) {
    near[0].push(g);
    near[g].push(0);
  }
  for (const [a, b] of lines) {
    near[a].push(b);
    near[b].push(a);
  }
  const entry = new Int32Array(n + 1);
  const low = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const lost = new Array(n + 1).fill(0);
  const used = new Int32Array(n + 1);
  const stack = [0];
  entry[0] = low[0] = 1;
  let clock = 1;
  while (stack.length) {
    const u = stack[stack.length - 1];
    if (used[u] < near[u].length) {
      const v = near[u][used[u]++];
      if (!entry[v]) {
        entry[v] = low[v] = ++clock;
        stack.push(v);
      } else if (entry[v] < low[u]) {
        low[u] = entry[v];
      }
    } else {
      stack.pop();
      if (!stack.length) break;
      const p = stack[stack.length - 1];
      low[p] = Math.min(low[p], low[u]);
      size[p] += size[u];
      if (low[u] >= entry[p]) lost[p] += size[u];
    }
  }
  return lost.slice(1);
}

const [n, m, k] = data;
const generators = data.slice(3, 3 + k);
const lines = [];
for (let i = 0; i < m; i++) lines.push([data[3 + k + 2 * i], data[4 + k + 2 * i]]);
console.log(darkRooms(n, generators, lines).join(" "));
