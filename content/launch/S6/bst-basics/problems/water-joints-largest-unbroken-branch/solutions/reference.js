const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [size, top node].
function tidyBranch(n, val, left, right) {
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const u = order[i];
    if (left[u]) order.push(left[u]);
    if (right[u]) order.push(right[u]);
  }
  const good = new Array(n + 1).fill(true), sz = new Array(n + 1).fill(0);
  const low = val.slice(), high = val.slice();
  let best = 0, top = 0;
  for (let i = n - 1; i >= 0; i--) {
    const u = order[i], l = left[u], r = right[u];
    if (l) {
      good[u] = good[l] && high[l] < val[u];
      low[u] = Math.min(low[u], low[l]);
      high[u] = Math.max(high[u], high[l]);
    }
    if (r) {
      good[u] = good[u] && good[r] && low[r] > val[u];
      low[u] = Math.min(low[u], low[r]);
      high[u] = Math.max(high[u], high[r]);
    }
    sz[u] = 1 + sz[l] + sz[r];
    if (good[u] && high[u] - low[u] + 1 === sz[u]) {
      if (sz[u] > best || (sz[u] === best && u < top)) {
        best = sz[u];
        top = u;
      }
    }
  }
  return [best, top];
}

const n = data[0];
const val = [0], left = [0], right = [0];
for (let i = 1; i <= n; i++) {
  val.push(data[3 * i - 2]);
  left.push(data[3 * i - 1]);
  right.push(data[3 * i]);
}
console.log(tidyBranch(n, val, left, right).join(" "));
