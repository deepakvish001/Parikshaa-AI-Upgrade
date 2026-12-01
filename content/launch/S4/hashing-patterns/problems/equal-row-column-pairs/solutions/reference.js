const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const at = (r, c) => data[1 + r * n + c];
// Each row becomes 1 key: its codes joined with a space. The space keeps "1 12" and "11 2" apart.
const rows = new Map();
for (let r = 0; r < n; r++) {
  const parts = [];
  for (let c = 0; c < n; c++) parts.push(at(r, c));
  const key = parts.join(" ");
  rows.set(key, (rows.get(key) || 0) + 1);
}
// Each column, read top to bottom, is built the same way; it pairs with every equal row.
let pairs = 0;
for (let c = 0; c < n; c++) {
  const parts = [];
  for (let r = 0; r < n; r++) parts.push(at(r, c));
  pairs += rows.get(parts.join(" ")) || 0;
}
process.stdout.write(pairs + "\n");
