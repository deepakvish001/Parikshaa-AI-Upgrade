const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] for i = 2..n, bricks[i] for i = 1..n.
function mostBricks(n, parent, bricks) {
  const off = new Array(n + 1).fill(0);
  const alone = bricks.slice();
  const pair = new Array(n + 1).fill(-1e12);
  for (let v = n; v >= 2; v--) {
    const p = parent[v];
    off[p] += Math.max(off[v], alone[v], pair[v]);
    pair[p] = Math.max(pair[p] + off[v], alone[p] + alone[v]);
    alone[p] += off[v];
  }
  return Math.max(off[1], alone[1], pair[1]);
}

const n = data[0];
const bricks = [0, ...data.slice(1, 1 + n)];
const parent = [0, 0, ...data.slice(1 + n)];
console.log(mostBricks(n, parent, bricks));
