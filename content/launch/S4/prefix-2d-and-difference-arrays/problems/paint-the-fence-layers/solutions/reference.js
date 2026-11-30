const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), m = Number(data[1]), k = Number(data[2]);
// Planks are 1-based. d has boxes 0..n + 1, because a painter with r = n writes to d[n + 1].
const d = new Int32Array(n + 2);
for (let j = 0; j < m; j++) {
  const l = Number(data[3 + 2 * j]), r = Number(data[4 + 2 * j]);
  d[l] += 1; // one more coat starts at plank l
  d[r + 1] -= 1; // and stops after plank r
}
// The running sum of d is the number of coats on each plank.
let cur = 0, ans = 0;
for (let i = 1; i <= n; i++) {
  cur += d[i];
  if (cur >= k) ans += 1; // at least k coats, not exactly k
}
process.stdout.write(ans + "\n");
