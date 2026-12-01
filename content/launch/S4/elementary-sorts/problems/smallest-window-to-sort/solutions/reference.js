const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
// l = the first index with a[l] > a[l + 1]; none means already non-decreasing.
let l = 0;
while (l + 1 < n && a[l] <= a[l + 1]) l++;
if (l === n - 1) {
  process.stdout.write("0 0\n");
} else {
  // r = the last index with a[r - 1] > a[r].
  let r = n - 1;
  while (a[r - 1] <= a[r]) r--;
  let lo = a[l], hi = a[l];
  for (let i = l; i <= r; i++) {
    if (a[i] < lo) lo = a[i];
    if (a[i] > hi) hi = a[i];
  }
  while (l > 0 && a[l - 1] > lo) l--;
  while (r < n - 1 && a[r + 1] < hi) r++;
  process.stdout.write((l + 1) + " " + (r + 1) + "\n");
}
