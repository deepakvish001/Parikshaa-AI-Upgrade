const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestHaul(n, m, r, catches) {
  const pre = new Array(n + 1).fill(0);
  const best = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + catches[i];
  let start = -1e15;
  for (let i = 1; i <= n; i++) {
    best[i] = best[i - 1];
    const j = i - m;
    if (j >= 0) {
      start = Math.max(start, best[Math.max(0, j - r)] - pre[j]);
      best[i] = Math.max(best[i], start + pre[i]);
    }
  }
  return best[n];
}

console.log(bestHaul(data[0], data[1], data[2], data.slice(3)));
