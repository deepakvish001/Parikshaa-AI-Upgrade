const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h[0..n-1]. Return the smallest total soil with exactly k sections.
function leastSoil(n, k, h) {
  const reach = new Array(n + 1).fill(0), ground = new Array(n + 1).fill(0), stack = [];
  for (let i = n - 1; i >= 0; i--) {
    while (stack.length && h[stack[stack.length - 1]] < h[i]) stack.pop();
    const nxt = stack.length ? stack[stack.length - 1] : n;
    reach[i] = h[i] * (nxt - i) + reach[nxt];
    stack.push(i);
  }
  for (let i = 0; i < n; i++) ground[i + 1] = ground[i] + h[i];
  const table = [Int32Array.from({ length: n }, (_, i) => i)];
  for (let width = 1; 2 * width <= n; width *= 2) {
    const row = table[table.length - 1];
    table.push(Int32Array.from({ length: n - 2 * width + 1 }, (_, i) => (h[row[i]] >= h[row[i + width]] ? row[i] : row[i + width])));
  }
  let dp = new Array(n + 1).fill(1e18), fresh;
  dp[0] = 0;
  const solve = (lo, hi, first, last) => {
    if (lo > hi) return;
    const mid = (lo + hi) >> 1;
    let best = Infinity, pick = first;
    for (let p = first; p <= Math.min(mid - 1, last); p++) {
      const level = 31 - Math.clz32(mid - p);
      const a = table[level][p], b = table[level][mid - (1 << level)];
      const top = h[a] >= h[b] ? a : b;
      const value = dp[p] + (reach[p] - reach[top] + h[top] * (mid - top) - (ground[mid] - ground[p]));
      if (value < best) { best = value; pick = p; }
    }
    fresh[mid] = best;
    solve(lo, mid - 1, first, pick);
    solve(mid + 1, hi, pick, last);
  };
  for (let layer = 1; layer <= k; layer++) {
    fresh = new Array(n + 1).fill(1e18);
    solve(layer, n, layer - 1, n - 1);
    dp = fresh;
  }
  return dp[n];
}

console.log(String(leastSoil(data[0], data[1], data.slice(2))));
