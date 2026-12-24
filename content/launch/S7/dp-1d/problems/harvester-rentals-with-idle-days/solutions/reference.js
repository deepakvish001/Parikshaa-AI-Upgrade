const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestProfit(earn, L, g, c) {
  const n = earn.length;
  const total = new Array(n + 1).fill(0);
  const best = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    total[i] = total[i - 1] + earn[i - 1];
    best[i] = best[i - 1];
    if (i >= L) {
      const job = total[i] - total[i - L] - c + best[Math.max(0, i - L - g)];
      if (job > best[i]) best[i] = job;
    }
  }
  return best[n];
}

console.log(bestProfit(data.slice(4), data[1], data[2], data[3]));
