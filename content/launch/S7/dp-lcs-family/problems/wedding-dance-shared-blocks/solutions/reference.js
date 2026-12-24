const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function blockSteps(a, b, k) {
  const n = a.length;
  const m = b.length;
  const best = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
  let run = new Int32Array(m + 1);
  let stop = new Int32Array(m + 1);
  for (let i = 1; i <= n; i++) {
    const newRun = new Int32Array(m + 1);
    const newStop = new Int32Array(m + 1);
    for (let j = 1; j <= m; j++) {
      let top = Math.max(best[i - 1][j], best[i][j - 1]);
      if (a[i - 1] === b[j - 1]) {
        const len = run[j - 1] + 1;
        newRun[j] = len;
        if (len >= k) {
          let value = best[i - k][j - k] + k;
          if (len > k && stop[j - 1] + 1 > value) value = stop[j - 1] + 1;
          newStop[j] = value;
          if (value > top) top = value;
        }
      }
      best[i][j] = top;
    }
    run = newRun;
    stop = newStop;
  }
  return best[n][m];
}

console.log(blockSteps(data[1], data[2], Number(data[0])));
