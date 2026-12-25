const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestPay(need, pay) {
  const n = need.length;
  const best = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    best[i] = best[i + 1];
    if (i + need[i] <= n) best[i] = Math.max(best[i], pay[i] + best[i + need[i]]);
  }
  return best[0];
}

const n = data[0];
console.log(bestPay(data.slice(1, n + 1), data.slice(n + 1)));
