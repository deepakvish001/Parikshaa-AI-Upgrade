const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return one string of three characters ('0' or '1') for every question [a, b, c].
function middleRooms(n, edges, queries) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    near[u].push(v);
    near[v].push(u);
  }
  const disc = new Int32Array(n + 1), low = new Int32Array(n + 1), up = new Int32Array(n + 1), at = new Int32Array(n + 1);
  const work = [1], stack = [], blocks = [];
  let timer = 1;
  disc[1] = low[1] = 1;
  while (work.length) {
    const room = work[work.length - 1];
    if (at[room] < near[room].length) {
      const to = near[room][at[room]++];
      if (!disc[to]) {
        disc[to] = low[to] = ++timer;
        up[to] = room;
        stack.push(to);
        work.push(to);
      } else if (to !== up[room]) low[room] = Math.min(low[room], disc[to]);
      continue;
    }
    work.pop();
    const p = up[room];
    if (!p) continue;
    low[p] = Math.min(low[p], low[room]);
    if (low[room] >= disc[p]) {
      const members = [];
      do members.push(stack.pop());
      while (members[members.length - 1] !== room);
      blocks.push([p, members]);
    }
  }
  const total = n + blocks.length + 1;
  const depth = new Int32Array(total);
  const jump = Array.from({ length: 16 }, () => new Int32Array(total));
  const place = (x, p) => {
    depth[x] = depth[p] + 1;
    jump[0][x] = p;
    for (let k = 1; k < 16; k++) jump[k][x] = jump[k - 1][jump[k - 1][x]];
  };
  for (let k = 0; k < 16; k++) jump[k][1] = 1;
  for (let k = blocks.length - 1; k >= 0; k--) {
    place(n + 1 + k, blocks[k][0]);
    for (const x of blocks[k][1]) place(x, n + 1 + k);
  }
  const dist = (x, y) => {
    const sum = depth[x] + depth[y];
    if (depth[x] < depth[y]) [x, y] = [y, x];
    const gap = depth[x] - depth[y];
    for (let k = 0; k < 16; k++) if ((gap >> k) & 1) x = jump[k][x];
    if (x !== y) {
      for (let k = 15; k >= 0; k--)
        if (jump[k][x] !== jump[k][y]) {
          x = jump[k][x];
          y = jump[k][y];
        }
      x = jump[0][x];
    }
    return sum - 2 * depth[x];
  };
  return queries.map(([a, b, c]) => {
    const ab = dist(a, b), ac = dist(a, c), bc = dist(b, c);
    return [ab + ac - bc, ab + bc - ac, ac + bc - ab].map((s) => (s <= 2 ? "1" : "0")).join("");
  });
}

const [n, m, q] = data;
let p = 3;
const edges = [], queries = [];
for (let i = 0; i < m; i++, p += 2) edges.push([data[p], data[p + 1]]);
for (let i = 0; i < q; i++, p += 3) queries.push([data[p], data[p + 1], data[p + 2]]);
console.log(middleRooms(n, edges, queries).join("\n"));
