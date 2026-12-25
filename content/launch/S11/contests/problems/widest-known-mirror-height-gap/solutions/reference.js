const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// readings is a list of [u, v, d]: height[v] - height[u] = d. Return the largest known difference.
function widestGap(n, readings) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, d] of readings) {
    near[u].push([v, d]);
    near[v].push([u, -d]);
  }
  const height = new Array(n + 1).fill(null);
  let best = 0;
  for (let start = 1; start <= n; start++) {
    if (height[start] !== null) continue;
    height[start] = 0;
    const order = [start];
    let low = 0, high = 0;
    for (let i = 0; i < order.length; i++) {
      const x = order[i];
      for (const [y, d] of near[x]) {
        if (height[y] !== null) continue;
        height[y] = height[x] + d;
        low = Math.min(low, height[y]);
        high = Math.max(high, height[y]);
        order.push(y);
      }
    }
    best = Math.max(best, high - low);
  }
  return best;
}

const n = data[0], m = data[1];
const readings = [];
for (let i = 0; i < m; i++) readings.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(String(widestGap(n, readings)));
