const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest total points.
function maxPoints(colour) {
  const runs = [];
  for (const c of colour) {
    if (runs.length && runs[runs.length - 1][0] === c) runs[runs.length - 1][1]++;
    else runs.push([c, 1]);
  }
  const memo = new Int32Array(101 * 101 * 101);
  function solve(l, r, k) {
    if (l > r) return 0;
    const key = (l * 101 + r) * 101 + k;
    if (memo[key]) return memo[key];
    const total = runs[l][1] + k;
    let best = total * total + solve(l + 1, r, 0);
    for (let m = l + 2; m <= r; m++) {
      if (runs[m][0] === runs[l][0]) best = Math.max(best, solve(l + 1, m - 1, 0) + solve(m, r, total));
    }
    memo[key] = best;
    return best;
  }
  return solve(0, runs.length - 1, 0);
}

console.log(maxPoints(data.slice(1)));
