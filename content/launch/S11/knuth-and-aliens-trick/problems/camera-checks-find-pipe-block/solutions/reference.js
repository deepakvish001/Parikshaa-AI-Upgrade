const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w[0..n-1] are the past counts of the joints. Return the least bill or -1.
function leastChecks(n, h, w) {
  if (n > 1 << h) return -1;
  const before = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) before[i + 1] = before[i] + w[i];
  const BIG = 1e18;
  let old = new Float64Array(n * n).fill(BIG);
  let cur = new Float64Array(n * n);
  const cut = new Int32Array(n * n);
  for (let i = 0; i < n; i++) old[i * n + i] = 0;
  for (let depth = 1; depth <= Math.min(h, n - 1); depth++) {
    const half = 1 << (depth - 1);
    cur.fill(BIG);
    for (let i = 0; i < n; i++) {
      cur[i * n + i] = 0;
      cut[i * n + i] = i;
    }
    for (let size = 2; size <= Math.min(2 * half, n); size++) {
      for (let i = 0; i + size <= n; i++) {
        const j = i + size - 1;
        const low = Math.max(cut[i * n + j - 1], j - half);
        const high = Math.min(cut[(i + 1) * n + j], i + half - 1, j - 1);
        let best = BIG, where = low;
        for (let k = low; k <= high; k++) {
          const total = old[i * n + k] + old[(k + 1) * n + j];
          if (total < best) {
            best = total;
            where = k;
          }
        }
        cur[i * n + j] = best + before[j + 1] - before[i];
        cut[i * n + j] = where;
      }
    }
    const swap = old;
    old = cur;
    cur = swap;
  }
  return old[n - 1];
}

console.log(String(leastChecks(data[0], data[1], data.slice(2))));
