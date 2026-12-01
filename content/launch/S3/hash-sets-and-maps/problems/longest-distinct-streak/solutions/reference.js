const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
// Values are at most 10^9, so Number is exact. A Map keeps the last position of each song.
const last = new Map();
let left = 0, best = 0, start = 0;
for (let right = 0; right < n; right++) {
  const x = Number(data[1 + right]);
  const p = last.has(x) ? last.get(x) : -1;
  if (p >= left) left = p + 1;
  last.set(x, right);
  if (right - left + 1 > best) {
    best = right - left + 1;
    start = left;
  }
}
process.stdout.write(`${best} ${start + 1}\n`);
