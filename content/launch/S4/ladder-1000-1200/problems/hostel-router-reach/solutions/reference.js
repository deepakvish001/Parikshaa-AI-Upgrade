const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), m = Number(data[1]);
const a = new Array(n), b = new Array(m);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
for (let j = 0; j < m; j++) b[j] = Number(data[2 + n + j]);
b.sort((x, y) => x - y); // numbers, not text
let r = 0;
for (let i = 0; i < n; i++) {
  const x = a[i];
  // Closed search: the first router at or after x. If there is none, j stays m.
  let lo = 0, hi = m - 1, j = m;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (b[mid] >= x) {
      j = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  let d = Infinity;
  if (j < m) d = b[j] - x;
  if (j > 0) d = Math.min(d, x - b[j - 1]);
  r = Math.max(r, d);
}
process.stdout.write(r + "\n");
