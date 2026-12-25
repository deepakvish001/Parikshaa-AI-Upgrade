const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cables form a tree. Return the number of critical rooms after each added cable.
function criticalRooms(n, cables, added) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of cables) {
    near[u].push(v);
    near[v].push(u);
  }
  const depth = new Int32Array(n + 1), top = new Int32Array(n + 1), link = new Int32Array(n + 1);
  const jump = Array.from({ length: 16 }, () => new Int32Array(n + 1));
  const groups = near.map((list) => list.length);
  for (let k = 0; k < 16; k++) jump[k][1] = 1;
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const x = order[i];
    for (const y of near[x]) {
      if (y === jump[0][x]) continue;
      depth[y] = depth[x] + 1;
      jump[0][y] = top[y] = x;
      for (let k = 1; k < 16; k++) jump[k][y] = jump[k - 1][jump[k - 1][y]];
      order.push(y);
    }
  }
  let critical = 0;
  for (let x = 1; x <= n; x++) {
    link[x] = x;
    if (groups[x] > 1) critical++;
  }
  const find = (x) => {
    while (link[x] !== x) x = link[x] = link[link[x]];
    return x;
  };
  return added.map(([u, v]) => {
    let x = u, y = v;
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
    const meet = x;
    for (const end of [u, v]) {
      if (end === meet) continue;
      let group = find(end);
      while (depth[top[group]] > depth[meet]) {
        const room = top[group], above = find(room);
        link[group] = above;
        group = above;
        if (--groups[room] === 1) critical--;
      }
    }
    if (u !== meet && v !== meet) {
      let a = find(u), b = find(v);
      if (a !== b) {
        if (depth[top[a]] < depth[top[b]]) [a, b] = [b, a];
        link[a] = b;
        if (--groups[meet] === 1) critical--;
      }
    }
    return critical;
  });
}

const [n, q] = data;
let p = 2;
const cables = [], added = [];
for (let i = 0; i < n - 1; i++, p += 2) cables.push([data[p], data[p + 1]]);
for (let i = 0; i < q; i++, p += 2) added.push([data[p], data[p + 1]]);
console.log(criticalRooms(n, cables, added).join("\n"));
