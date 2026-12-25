const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// size[0..n-1] are the piece lengths. Return the least welding cost.
function leastWelding(n, m, size) {
  const before = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) before[i + 1] = before[i] + size[i];
  const block = new Float64Array(n * n);
  const cut = new Int32Array(n * n);
  for (let i = 0; i < n; i++) cut[i * n + i] = i;
  for (let i = n - 2; i >= 0; i--) {
    for (let j = i + 1; j < n; j++) {
      const low = cut[i * n + j - 1];
      const high = Math.min(cut[(i + 1) * n + j], j - 1);
      let best = Infinity, where = low;
      for (let k = low; k <= high; k++) {
        const total = block[i * n + k] + block[(k + 1) * n + j];
        if (total < best) {
          best = total;
          where = k;
        }
      }
      block[i * n + j] = best + before[j + 1] - before[i];
      cut[i * n + j] = where;
    }
  }
  let old = new Float64Array(n + 1);
  for (let j = 1; j <= n; j++) old[j] = block[j - 1];
  let last = new Int32Array(n + 2);
  for (let t = 2; t <= m; t++) {
    const cur = new Float64Array(n + 1);
    const now = new Int32Array(n + 2);
    now[n + 1] = n - 1;
    for (let j = n; j >= t; j--) {
      const low = Math.max(last[j], t - 1);
      const high = Math.min(now[j + 1], j - 1);
      let best = Infinity, where = low;
      for (let i = low; i <= high; i++) {
        const total = old[i] + block[i * n + j - 1];
        if (total < best) {
          best = total;
          where = i;
        }
      }
      cur[j] = best;
      now[j] = where;
    }
    old = cur;
    last = now;
  }
  return old[n];
}

console.log(String(leastWelding(data[0], data[1], data.slice(2))));
