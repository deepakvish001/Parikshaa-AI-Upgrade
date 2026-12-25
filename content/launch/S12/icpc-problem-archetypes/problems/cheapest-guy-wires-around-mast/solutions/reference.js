const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function spoke(x, y, cost) {
  const half = y > 0 || (y === 0 && x > 0) ? 0 : 1;
  return [half, y === 0 ? -Number.MAX_VALUE : -x / y + 0, cost];
}

function byAngle(p, q) {
  return p[0] - q[0] || (p[1] < q[1] ? -1 : p[1] > q[1] ? 1 : 0);
}

// [cheapest first, cheapest second, cheapest first-then-second]
function combine(a, b) {
  return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.min(a[2], b[2], a[0] + b[1])];
}
function cheapestAnchors(xs, ys, costs) {
  const spokes = [];
  for (let i = 0; i < xs.length; i++) spokes.push(spoke(xs[i], ys[i], costs[i]), spoke(-xs[i], -ys[i], Infinity));
  spokes.sort(byAngle);
  const cost = [];
  for (let i = 0; i < spokes.length; i++) {
    if (i === 0 || byAngle(spokes[i - 1], spokes[i]) !== 0) cost.push(spokes[i][2]);
    else cost[cost.length - 1] = Math.min(cost[cost.length - 1], spokes[i][2]);
  }
  const m = cost.length;
  const half = m / 2;
  let size = 1;
  while (size < 2 * m) size *= 2;
  const empty = [Infinity, Infinity, Infinity];
  const tree = new Array(2 * size).fill(empty);
  for (let k = 0; k < 2 * m; k++) tree[size + k] = [cost[k % m], cost[(k + half) % m], Infinity];
  for (let node = size - 1; node > 0; node--) tree[node] = combine(tree[2 * node], tree[2 * node + 1]);
  let best = Infinity;
  for (let a = 0; a < m; a++) {
    if (cost[a] === Infinity) continue;
    const start = (a + half) % m;
    let low = start + 1 + size;
    let high = start + half + size;
    let left = empty;
    let right = empty;
    for (; low < high; low >>= 1, high >>= 1) {
      if (low & 1) left = combine(left, tree[low++]);
      if (high & 1) right = combine(tree[--high], right);
    }
    best = Math.min(best, cost[a] + combine(left, right)[2]);
  }
  const lines = [];
  for (let k = 0; k < half; k++) {
    if (cost[k] < Infinity && cost[k + half] < Infinity) lines.push(cost[k] + cost[k + half]);
  }
  lines.sort((p, q) => p - q);
  if (lines.length > 1) best = Math.min(best, lines[0] + lines[1]);
  return best < Infinity ? best : -1;
}

const xs = [];
const ys = [];
const costs = [];
for (let i = 0; i < data[0]; i++) {
  xs.push(data[1 + 3 * i]);
  ys.push(data[2 + 3 * i]);
  costs.push(data[3 + 3 * i]);
}
console.log(String(cheapestAnchors(xs, ys, costs)));
