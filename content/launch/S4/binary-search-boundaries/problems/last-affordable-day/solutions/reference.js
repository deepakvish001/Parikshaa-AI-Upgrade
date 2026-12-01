const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), q = Number(data[1]);
const p = new Array(n);
for (let i = 0; i < n; i++) p[i] = Number(data[2 + i]);
const out = [];
for (let k = 0; k < q; k++) {
  const b = Number(data[2 + n + k]);
  // Last true: the last index with p[mid] <= b. -1 means even day 1 is too costly.
  let ans = -1;
  let lo = 0, hi = n - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (p[mid] <= b) {
      ans = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  out.push(String(ans + 1));
}
process.stdout.write(out.join("\n") + "\n");
