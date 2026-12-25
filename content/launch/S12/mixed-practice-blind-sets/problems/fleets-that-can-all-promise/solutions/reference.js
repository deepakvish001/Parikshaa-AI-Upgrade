const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function keeps(a, k, low, x) {
  const n = a.length, size = 2 * n + 1;
  const prefix = new Int32Array(n + 1), tree = new Int32Array(size + 1).fill(-1), dp = new Int32Array(n + 1).fill(-1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + (a[i] >= x ? 1 : -1);
  dp[0] = 0;
  for (let i = low; i <= n; i++) {
    const j = i - low;
    if (dp[j] >= 0)
      for (let at = prefix[j] + n + 1; at <= size; at += at & -at) if (tree[at] < dp[j]) tree[at] = dp[j];
    let found = -1;
    for (let at = prefix[i] + n + 1; at > 0; at &= at - 1) if (tree[at] > found) found = tree[at];
    if (found >= 0) dp[i] = found + 1;
  }
  return dp[n] >= k;
}

// a holds the powers. Return the largest promise, or -1.
function bestPromise(n, k, low, a) {
  if (k * low > n) return -1;
  const values = Int32Array.from(a).sort();
  let left = 0, right = n - 1;
  while (left < right) {
    const mid = (left + right + 1) >> 1;
    if (keeps(a, k, low, values[mid])) left = mid;
    else right = mid - 1;
  }
  return values[left];
}

console.log(bestPromise(data[0], data[1], data[2], data.slice(3)));
