// Scores are at most 10^9 in size, so plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const a = data.slice(1, 1 + n).map(Number);
const m = Number(data[1 + n]);
const b = data.slice(2 + n, 2 + n + m).map(Number);
const merged = [];
const distinct = [];
let i = 0;
let j = 0;
while (i < n || j < m) {
  let x;
  if (j === m || (i < n && a[i] <= b[j])) x = a[i++];
  else x = b[j++];
  merged.push(x);
  if (distinct.length === 0 || distinct[distinct.length - 1] !== x) distinct.push(x);
}
process.stdout.write(merged.join(" ") + "\n" + distinct.join(" ") + "\n");
