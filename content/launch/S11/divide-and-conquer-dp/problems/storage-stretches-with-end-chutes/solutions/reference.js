const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w[0..n-1]. Return the smallest total cost with exactly k sections.
function leastMoving(n, k, w) {
  const total = new Array(n + 1).fill(0), moment = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    total[i + 1] = total[i] + w[i];
    moment[i + 1] = moment[i] + w[i] * i;
  }
  let dp = new Array(n + 1).fill(1e18), fresh;
  dp[0] = 0;
  const solve = (side, lo, hi, first, last) => {
    if (lo > hi) return;
    const mid = (lo + hi) >> 1, end = mid - 1;
    let best = Infinity, pick = first;
    for (let p = first; p <= Math.min(end, last); p++) {
      const grain = total[mid] - total[p], turn = moment[mid] - moment[p];
      const value = dp[p] + (side === 0 ? turn - p * grain : end * grain - turn);
      if (value < best) { best = value; pick = p; }
    }
    fresh[mid] = Math.min(fresh[mid], best);
    solve(side, lo, mid - 1, first, pick);
    solve(side, mid + 1, hi, pick, last);
  };
  for (let layer = 1; layer <= k; layer++) {
    fresh = new Array(n + 1).fill(1e18);
    for (let side = 0; side < 2; side++) solve(side, layer, n, layer - 1, n - 1);
    dp = fresh;
  }
  return dp[n];
}

console.log(String(leastMoving(data[0], data[1], data.slice(2))));
