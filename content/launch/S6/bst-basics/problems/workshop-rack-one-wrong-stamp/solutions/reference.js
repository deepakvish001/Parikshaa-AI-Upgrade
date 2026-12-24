const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [count, smallest node].
function suspects(n, val, left, right) {
  const order = [], stack = [];
  let node = 1;
  while (stack.length > 0 || node) {
    while (node) {
      stack.push(node);
      node = left[node];
    }
    node = stack.pop();
    order.push(node);
    node = right[node];
  }
  const a = [0, ...order.map((u) => val[u]), 1000000001];
  let total = 0;
  for (let i = 1; i < n; i++) if (a[i] >= a[i + 1]) total++;
  if (total === 0) return [0, 0];
  let count = 0, best = n + 1;
  for (let p = 1; p <= n; p++) {
    const near = (p > 1 && a[p - 1] >= a[p] ? 1 : 0) + (p < n && a[p] >= a[p + 1] ? 1 : 0);
    if (near === total && a[p + 1] - a[p - 1] >= 2) {
      count++;
      best = Math.min(best, order[p - 1]);
    }
  }
  return count ? [count, best] : [-1, -1];
}

const n = data[0];
const val = [0], left = [0], right = [0];
for (let i = 1; i <= n; i++) {
  val.push(data[3 * i - 2]);
  left.push(data[3 * i - 1]);
  right.push(data[3 * i]);
}
console.log(suspects(n, val, left, right).join(" "));
