const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i], c[i]: minutes and cut-off of old lot i+1. Return the smallest promise for each x, or -1.
function promiseTimes(d, c, xs) {
  const n = d.length;
  const lots = c.map((cut, i) => [cut, d[i]]).sort((a, b) => a[0] - b[0]);
  const done = [0];
  for (let i = 0; i < n; i++) done.push(done[i] + lots[i][1]);
  const low = new Array(n + 1).fill(1e18);
  for (let i = n - 1; i >= 0; i--) low[i] = Math.min(low[i + 1], lots[i][0] - done[i + 1]);
  return xs.map((x) => {
    if (low[0] < 0) return -1;
    let lo = 0, hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (low[mid] >= x) hi = mid;
      else lo = mid + 1;
    }
    return done[lo] + x;
  });
}

const n = data[0];
console.log(promiseTimes(data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n), data.slice(2 + 2 * n)).join(" "));
