const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// crop[0..n-1]. Return the smallest total belt length with exactly k bays.
function beltLength(n, k, crop) {
  const before = new Int32Array(n).fill(-1000000000);
  const after = new Int32Array(n).fill(1000000000);
  const seen = new Map();
  for (let i = 0; i < n; i++) {
    if (seen.has(crop[i])) { before[i] = seen.get(crop[i]); after[before[i]] = i; }
    seen.set(crop[i], i);
  }
  let dp = new Array(n + 1).fill(1e18), fresh;
  dp[0] = 0;
  let left = 0, right = -1, cost = 0;
  const moveTo = (l, r) => {
    while (right < r) { right++; if (before[right] >= left) cost += right - before[right]; }
    while (left > l) { left--; if (after[left] <= right) cost += after[left] - left; }
    while (right > r) { if (before[right] >= left) cost -= right - before[right]; right--; }
    while (left < l) { if (after[left] <= right) cost -= after[left] - left; left++; }
  };
  const solve = (lo, hi, first, last) => {
    if (lo > hi) return;
    const mid = (lo + hi) >> 1, end = mid - 1;
    moveTo(first, end);
    let best = Infinity, pick = first, now = cost;
    for (let cut = first; cut <= Math.min(last, end); cut++) {
      if (dp[cut] + now < best) { best = dp[cut] + now; pick = cut; }
      if (after[cut] <= end) now -= after[cut] - cut;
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

console.log(String(beltLength(data[0], data[1], data.slice(2))));
