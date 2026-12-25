const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function blockCut(n, channels) {
  const near = Array.from({ length: n + 1 }, () => []);
  const tree = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of channels) {
    near[u].push(v);
    near[v].push(u);
  }
  const low = new Int32Array(n + 1);
  const seen = new Int32Array(n + 1);
  const at = new Int32Array(n + 1);
  const from = new Int32Array(n + 1);
  const stack = [1];
  const work = [1];
  let clock = 1;
  seen[1] = low[1] = 1;
  while (work.length) {
    const x = work[work.length - 1];
    if (at[x] < near[x].length) {
      const y = near[x][at[x]++];
      if (!seen[y]) {
        seen[y] = low[y] = ++clock;
        from[y] = x;
        stack.push(y);
        work.push(y);
      } else {
        low[x] = Math.min(low[x], seen[y]);
      }
      continue;
    }
    work.pop();
    const p = from[x];
    if (!p) continue;
    low[p] = Math.min(low[p], low[x]);
    if (low[x] >= seen[p]) {
      const block = tree.length;
      tree.push([p]);
      tree[p].push(block);
      let y;
      do {
        y = stack.pop();
        tree[y].push(block);
        tree[block].push(y);
      } while (y !== x);
    }
  }
  return tree;
}

// channels holds [u, v], fleets holds arrays of islands. Return one count per fleet.
function splitters(n, channels, fleets) {
  const tree = blockCut(n, channels);
  const all = tree.length;
  const mark = new Int32Array(all);
  const parent = new Int32Array(all);
  const depth = new Int32Array(all);
  const above = new Int32Array(all);
  const tin = new Int32Array(all);
  const size = new Int32Array(all).fill(1);
  const heavy = new Int32Array(all);
  const head = new Int32Array(all);
  for (let x = 1; x <= n; x++) mark[x] = tree[x].length > 1 ? 1 : 0;
  above[1] = mark[1];
  const order = [];
  const stack = [1];
  while (stack.length) {
    const x = stack.pop();
    tin[x] = order.length;
    order.push(x);
    for (const y of tree[x])
      if (y !== parent[x]) {
        parent[y] = x;
        depth[y] = depth[x] + 1;
        above[y] = above[x] + mark[y];
        stack.push(y);
      }
  }
  for (let k = order.length - 1; k > 0; k--) {
    const x = order[k];
    const p = parent[x];
    size[p] += size[x];
    if (!heavy[p] || size[x] > size[heavy[p]]) heavy[p] = x;
  }
  for (const x of order)
    if (!head[x]) for (let y = x; y; y = heavy[y]) head[y] = x;
  const meet = (u, v) => {
    while (head[u] !== head[v]) {
      if (depth[head[u]] < depth[head[v]]) [u, v] = [v, u];
      u = parent[head[u]];
    }
    return depth[u] < depth[v] ? u : v;
  };
  return fleets.map((fleet) => {
    const k = fleet.length;
    if (k < 2) return 0;
    const ships = fleet.slice().sort((a, b) => tin[a] - tin[b]);
    let walk = 0;
    for (let i = 0; i < k; i++) {
      const u = ships[(i + k - 1) % k];
      const v = ships[i];
      walk += above[u] + above[v] - 2 * above[meet(u, v)];
    }
    const top = meet(ships[0], ships[k - 1]);
    let total = walk / 2 + mark[top];
    for (let i = 0; i < k; i++) {
      const x = ships[i];
      if (!mark[x]) continue;
      if (x === top) {
        if (meet(ships[1], ships[k - 1]) !== x) total--;
      } else if (i === k - 1 || tin[ships[i + 1]] >= tin[x] + size[x]) {
        total--;
      }
    }
    return total;
  });
}

const [n, m, q] = data;
const channels = [];
for (let i = 0; i < m; i++) channels.push([data[3 + 2 * i], data[4 + 2 * i]]);
let at = 3 + 2 * m;
const fleets = [];
for (let f = 0; f < q; f++) {
  fleets.push(data.slice(at + 1, at + 1 + data[at]));
  at += 1 + data[at];
}
console.log(splitters(n, channels, fleets).join("\n"));
