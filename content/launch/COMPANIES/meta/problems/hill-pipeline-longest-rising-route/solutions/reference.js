const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Tanks are 1..n, root 1, a missing child is 0. Return the number of tanks.
function longestRoute(n, d, height, left, right) {
  const up = new Int32Array(n + 1).fill(1);
  const down = new Int32Array(n + 1).fill(1);
  let best = 1;
  for (let u = n; u >= 1; u--) {
    for (const child of [left[u], right[u]]) {
      if (!child) continue;
      const step = height[child] - height[u];
      if (step >= 1 && step <= d) up[u] = Math.max(up[u], up[child] + 1);
      else if (-step >= 1 && -step <= d) down[u] = Math.max(down[u], down[child] + 1);
    }
    best = Math.max(best, up[u] + down[u] - 1);
  }
  return best;
}

const n = data[0];
const height = [0], left = [0], right = [0];
for (let i = 0; i < n; i++) {
  height.push(data[2 + 3 * i]);
  left.push(data[3 + 3 * i]);
  right.push(data[4 + 3 * i]);
}
console.log(longestRoute(n, data[1], height, left, right));
