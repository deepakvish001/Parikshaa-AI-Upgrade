const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lanes are [a, b, w]. Return the longest repeat-free length for every [u, v].
function longestWalks(n, lanes, queries) {
  const near = Array.from({ length: n + 1 }, () => []);
  lanes.forEach(([a, b, w], i) => {
    near[a].push([b, w, i]);
    near[b].push([a, w, i]);
  });
  const zeros = () => new Array(n + 1).fill(0);
  const disc = zeros(), low = zeros(), at = zeros(), door = zeros(), block = zeros(), depth = zeros();
  const deep = zeros(), loop = zeros(), pos = zeros(), far = zeros(), head = zeros();
  const lengths = [0], work = [1], stack = [], done = [];
  let timer = 1;
  head[1] = 1;
  door[1] = -1;
  disc[1] = low[1] = 1;
  while (work.length) {
    const x = work[work.length - 1];
    if (at[x] < near[x].length) {
      const [to, w, i] = near[x][at[x]++];
      if (!disc[to]) {
        disc[to] = low[to] = ++timer;
        deep[to] = deep[x] + w;
        head[to] = x;
        door[to] = i;
        stack.push(to);
        work.push(to);
      } else if (i !== door[x] && disc[to] < disc[x]) {
        low[x] = Math.min(low[x], disc[to]);
        loop[x] = deep[x] - deep[to] + w;
      }
      continue;
    }
    work.pop();
    if (x === 1) continue;
    const p = head[x];
    low[p] = Math.min(low[p], low[x]);
    if (low[x] >= disc[p]) {
      let length = 0, y;
      do {
        y = stack.pop();
        head[y] = p;
        block[y] = lengths.length;
        pos[y] = deep[y] - deep[p];
        length = Math.max(length, loop[y]);
        done.push(y);
      } while (y !== x);
      lengths.push(length);
    }
  }
  const jump = Array.from({ length: 15 }, () => new Int32Array(n + 1));
  for (let k = 0; k < 15; k++) jump[k][1] = 1;
  for (let i = done.length - 1; i >= 0; i--) {
    const y = done[i];
    depth[y] = depth[head[y]] + 1;
    far[y] = far[head[y]] + Math.max(pos[y], lengths[block[y]] - pos[y]);
    jump[0][y] = head[y];
    for (let k = 1; k < 15; k++) jump[k][y] = jump[k - 1][jump[k - 1][y]];
  }
  return queries.map(([u, v]) => {
    if (depth[u] < depth[v]) [u, v] = [v, u];
    let x = u, y = v;
    const gap = depth[u] - depth[v];
    for (let k = 0; k < 15; k++) if ((gap >> k) & 1) x = jump[k][x];
    if (x === y) return far[u] - far[v];
    for (let k = 14; k >= 0; k--)
      if (jump[k][x] !== jump[k][y]) {
        x = jump[k][x];
        y = jump[k][y];
      }
    if (block[x] !== block[y]) return far[u] + far[v] - 2 * far[head[x]];
    const apart = Math.abs(pos[x] - pos[y]);
    return far[u] - far[x] + far[v] - far[y] + Math.max(apart, lengths[block[x]] - apart);
  });
}

const [n, m, q] = data;
let p = 3;
const lanes = [], queries = [];
for (let i = 0; i < m; i++, p += 3) lanes.push([data[p], data[p + 1], data[p + 2]]);
for (let i = 0; i < q; i++, p += 2) queries.push([data[p], data[p + 1]]);
console.log(longestWalks(n, lanes, queries).join("\n"));
