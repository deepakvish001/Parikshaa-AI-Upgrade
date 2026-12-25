const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// price[0..n-1], fee[0..n-2]. Return the 1-based selling day of each arrival day.
function bestDays(n, price, fee) {
  const rent = new Array(n).fill(0);
  for (let d = 1; d < n; d++) rent[d] = rent[d - 1] + fee[d - 1];
  const day = new Array(n).fill(0);
  const solve = (lo, hi, first, last) => {
    if (lo > hi) return;
    const mid = (lo + hi) >> 1;
    let pick = -1, best = 0;
    for (let j = Math.max(mid, first); j <= last; j++) {
      const value = price[j] - rent[j - mid];
      if (pick < 0 || value > best) { best = value; pick = j; }
    }
    day[mid] = pick + 1;
    solve(lo, mid - 1, first, pick);
    solve(mid + 1, hi, pick, last);
  };
  solve(0, n - 1, 0, n - 1);
  return day;
}

const n = data[0];
console.log(bestDays(n, data.slice(1, n + 1), data.slice(n + 1)).join(" "));
