const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = parseInt(data[0], 10);
const res = [];
for (let i = 0; i < t; i++) {
  const k = parseInt(data[1 + 2 * i], 10), s = data[2 + 2 * i];
  const n = s.length;
  if (k === 1 || k >= n) {   // 1 row, or a row for every character: the order does not change
    res.push(s);
    continue;
  }
  // row r holds r, r + cycle, ...; a middle row also holds the climbing-back position j + cycle - 2r
  const cycle = 2 * k - 2;
  const parts = [];
  for (let r = 0; r < k; r++) {
    for (let j = r; j < n; j += cycle) {
      parts.push(s[j]);
      const mid = j + cycle - 2 * r;
      if (r > 0 && r < k - 1 && mid < n) parts.push(s[mid]);
    }
  }
  res.push(parts.join(""));
}
process.stdout.write(res.join("\n") + "\n");
