const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function goodPairs(points) {
  const m = points.length;
  if (m < 2) return 0;
  const byD = points.slice().sort((p, q) => p[0] - q[0]);
  const byA = points.slice().sort((p, q) => p[1] - q[1]);
  const lower = (x) => {
    let lo = 0;
    let hi = m;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (byA[mid][1] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const tree = new Int32Array(m + 1);
  let total = 0;
  let at = 0;
  for (const [d, a] of byA) {
    for (; at < m && byD[at][0] <= a; at++)
      for (let i = lower(byD[at][1]) + 1; i <= m; i += i & -i) tree[i]++;
    let below = 0;
    for (let i = lower(d); i > 0; i -= i & -i) below += tree[i];
    total += at - below;
  }
  for (const [d, a] of points) if (d <= a) total--;
  return total / 2;
}

// r[0] is harbour 1. channels holds [u, v, len]. Return the number of pairs.
function talkingPairs(n, r, channels) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of channels) {
    near[u].push([v, w]);
    near[v].push([u, w]);
  }
  const used = new Array(n + 1).fill(false);
  const size = new Int32Array(n + 1);
  const todo = [1];
  let total = 0;
  while (todo.length) {
    const order = [[todo.pop(), 0]];
    for (let k = 0; k < order.length; k++) {
      const [x, p] = order[k];
      size[x] = 0;
      for (const [y] of near[x]) if (y !== p && !used[y]) order.push([y, x]);
    }
    let centre = 0;
    for (let k = order.length - 1; k >= 0; k--) {
      const [x, p] = order[k];
      size[x]++;
      if (p) size[p] += size[x];
      if (!centre && 2 * size[x] >= order.length) centre = x;
    }
    used[centre] = true;
    const everyone = [[0, r[centre - 1]]];
    let inside = 0;
    for (const [first, w] of near[centre]) {
      if (used[first]) continue;
      const branch = [];
      const stack = [[first, centre, w]];
      while (stack.length) {
        const [x, p, d] = stack.pop();
        if (r[x - 1] >= d) branch.push([d, r[x - 1] - d]);
        for (const [y, step] of near[x]) if (y !== p && !used[y]) stack.push([y, x, d + step]);
      }
      inside += goodPairs(branch);
      for (const point of branch) everyone.push(point);
      todo.push(first);
    }
    total += goodPairs(everyone) - inside;
  }
  return total;
}

const n = data[0];
const r = data.slice(1, 1 + n);
const channels = [];
for (let k = 1 + n; k + 2 < data.length; k += 3) channels.push([data[k], data[k + 1], data[k + 2]]);
console.log(String(talkingPairs(n, r, channels)));
