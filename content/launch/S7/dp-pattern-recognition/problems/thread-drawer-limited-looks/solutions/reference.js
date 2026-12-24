const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestLooks(freq, h) {
  const n = freq.length, far = 1e12;
  const total = [0];
  for (const f of freq) total.push(total[total.length - 1] + f);
  const fresh = () => Array.from({ length: n + 1 }, (_, l) => Array.from({ length: n + 1 }, (_, r) => (l >= r ? 0 : far)));
  let best = fresh();
  for (let depth = 1; depth <= h; depth++) {
    const now = fresh();
    for (let length = 1; length <= n; length++) {
      for (let l = 0; l + length <= n; l++) {
        const r = l + length;
        let side = far;
        for (let m = l; m < r; m++) side = Math.min(side, best[l][m] + best[m + 1][r]);
        now[l][r] = Math.min(far, side + total[r] - total[l]);
      }
    }
    best = now;
  }
  return best[0][n] < far ? best[0][n] : -1;
}

console.log(fewestLooks(data.slice(2), data[1]));
