const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function longestShared(k, a, b) {
  const n = a.length, m = b.length;
  const best = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
  const run = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++) {
      let top = Math.max(best[i - 1][j], best[i][j - 1]);
      if (a[i - 1] === b[j - 1]) {
        run[i][j] = run[i - 1][j - 1] + 1;
        for (let s = k; s <= run[i][j] && s < 2 * k; s++) top = Math.max(top, best[i - s][j - s] + s);
      }
      best[i][j] = top;
    }
  return best[n][m];
}

console.log(longestShared(Number(data[0]), data[1], data[2]));
