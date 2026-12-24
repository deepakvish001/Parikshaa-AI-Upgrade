const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest pass level that reaches n within k rides, or -1.
function cheapestPass(n, u, v, w, k) {
  if (n === 1) return 0;
  const ferry = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < u.length; i++) {
    ferry[u[i]].push([v[i], w[i]]);
    ferry[v[i]].push([u[i], w[i]]);
  }
  const enough = (level) => {
    const rides = new Int32Array(n + 1).fill(-1);
    rides[1] = 0;
    const order = [1];
    for (let head = 0; head < order.length; head++) {
      const x = order[head];
      for (const [y, c] of ferry[x])
        if (c <= level && rides[y] < 0) {
          rides[y] = rides[x] + 1;
          order.push(y);
        }
    }
    return rides[n] >= 0 && rides[n] <= k;
  };
  const levels = w.slice().sort((a, b) => a - b);
  if (levels.length === 0 || !enough(levels[levels.length - 1])) return -1;
  let low = 0, high = levels.length - 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (enough(levels[mid])) high = mid;
    else low = mid + 1;
  }
  return levels[low];
}

const [n, m, k] = data;
const u = [], v = [], w = [];
for (let i = 0; i < m; i++) {
  u.push(data[3 + 3 * i]);
  v.push(data[4 + 3 * i]);
  w.push(data[5 + 3 * i]);
}
console.log(cheapestPass(n, u, v, w, k));
