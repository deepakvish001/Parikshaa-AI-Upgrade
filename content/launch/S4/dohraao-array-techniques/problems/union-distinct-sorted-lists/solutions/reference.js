const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), m = Number(data[1]);
const a = data.slice(2, 2 + n).map(Number);
const b = data.slice(2 + n, 2 + n + m).map(Number);
// Merge with 2 pointers; a value is new when it differs from the last value counted.
let i = 0, j = 0, count = 0, last = 0;
while (i < n || j < m) {
  let x;
  if (j === m || (i < n && a[i] <= b[j])) x = a[i++];
  else x = b[j++];
  if (count > 0 && x === last) continue;
  count++;
  last = x;
}
process.stdout.write(count + "\n");
