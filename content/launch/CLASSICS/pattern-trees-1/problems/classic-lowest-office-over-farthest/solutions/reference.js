const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// left[u], right[u] are the offices below u (0 = none). Return [office, depth].
function lowestOffice(n, left, right) {
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const u = order[i];
    if (left[u]) order.push(left[u]);
    if (right[u]) order.push(right[u]);
  }
  const height = new Int32Array(n + 1);
  const chosen = new Int32Array(n + 1);
  for (let i = order.length - 1; i >= 0; i--) {
    const u = order[i];
    const a = left[u];
    const b = right[u];
    if (height[a] > height[b]) chosen[u] = chosen[a];
    else if (height[b] > height[a]) chosen[u] = chosen[b];
    else chosen[u] = u;
    height[u] = 1 + Math.max(height[a], height[b]);
  }
  return [chosen[1], height[1] - 1];
}

const n = data[0];
const left = new Array(n + 1).fill(0);
const right = new Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) {
  left[i] = data[2 * i - 1];
  right[i] = data[2 * i];
}
console.log(lowestOffice(n, left, right).join(" "));
