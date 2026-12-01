// Sort, then 2 pointers. The count stays below 2^53 (at most about 2 * 10^10), so a plain
// number is exact; scores and k are below 2^53 too.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const k = Number(data[pos++]);
  const a = new Float64Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
  a.sort();
  let count = 0, l = 0, r = n - 1;
  while (l < r) {
    if (a[l] + a[r] >= k) {
      count += r - l;
      r--;
    } else {
      l++;
    }
  }
  out.push(String(count));
}
process.stdout.write(out.join("\n") + "\n");
