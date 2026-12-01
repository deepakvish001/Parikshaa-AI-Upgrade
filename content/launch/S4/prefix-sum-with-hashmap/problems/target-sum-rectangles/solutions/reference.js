const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1], k = data[2];
// Every total is at most 1.5 * 10^10 in size and the count at most about 5.8 * 10^9, both far
// below 2^53, so plain Numbers are exact.
const g = [];
for (let i = 0; i < n; i++) g.push(data.slice(3 + i * m, 3 + (i + 1) * m));
let ans = 0;
const col = new Float64Array(m);   // col[c] = sum of column c over the rows top..bot
const seen = new Map();            // prefix total -> how many prefixes so far have it
for (let top = 0; top < n; top++) {
  col.fill(0);
  for (let bot = top; bot < n; bot++) {
    const row = g[bot];
    seen.clear();
    seen.set(0, 1);
    let pre = 0;
    for (let c = 0; c < m; c++) {
      col[c] += row[c];
      pre += col[c];
      ans += seen.get(pre - k) || 0;
      seen.set(pre, (seen.get(pre) || 0) + 1);
    }
  }
}
process.stdout.write(ans + "\n");
