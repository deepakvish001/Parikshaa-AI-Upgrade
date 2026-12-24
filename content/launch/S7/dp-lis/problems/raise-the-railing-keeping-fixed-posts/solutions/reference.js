const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The smallest number of posts to recut, or -1.
function fewestRecuts(n, g, a, f) {
  let low = -Infinity, kept = 0, start = 0;
  for (let i = 0; i <= n; i++) {
    if (i < n && !f[i]) continue;
    const here = i < n ? a[i] - i * g : Infinity;
    if (here < low) return -1;
    const ends = [];
    for (let j = start; j < i; j++) {
      const x = a[j] - j * g;
      if (x < low || x > here) continue;
      let lo = 0, hi = ends.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (ends[mid] <= x) lo = mid + 1;
        else hi = mid;
      }
      ends[lo] = x;
    }
    kept += ends.length + (i < n ? 1 : 0);
    low = here;
    start = i + 1;
  }
  return n - kept;
}

const n = data[0], g = data[1];
console.log(fewestRecuts(n, g, data.slice(2, n + 2), data.slice(n + 2)));
