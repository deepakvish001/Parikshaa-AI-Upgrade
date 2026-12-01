const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1];
const a = data.slice(2, 2 + n), b = data.slice(2 + n, 2 + n + m);
let i = 0, j = 0;
let best = Math.abs(a[0] - b[0]);
while (i < n && j < m) {
  best = Math.min(best, Math.abs(a[i] - b[j]));
  // move the earlier bus
  if (a[i] < b[j]) i++;
  else j++;
}
process.stdout.write(best + "\n");
