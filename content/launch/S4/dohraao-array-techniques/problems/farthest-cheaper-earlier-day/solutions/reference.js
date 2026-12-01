const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);
const n = Number(data[0]);
const a = new Array(n);
for (let k = 0; k < n; k++) a[k] = Number(data[1 + k]);
// low[i] = cheapest price on days 0..i; high[j] = dearest price on days j..n-1.
const low = a.slice(), high = a.slice();
for (let k = 1; k < n; k++) low[k] = Math.min(low[k - 1], a[k]);
for (let k = n - 2; k >= 0; k--) high[k] = Math.max(high[k + 1], a[k]);
let best = 0, i = 0, j = 0;
while (i < n && j < n) {
  if (low[i] <= high[j]) {
    if (j - i > best) best = j - i;
    j++;
  } else {
    i++;
  }
}
process.stdout.write(best + "\n");
