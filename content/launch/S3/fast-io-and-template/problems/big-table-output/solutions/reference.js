// A product is at most 10^12, below 2^53, so plain numbers multiply exactly.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const m = data[1];
const a = data.slice(2, 2 + n);
const b = data.slice(2 + n, 2 + n + m);
const out = [];
for (let i = 0; i < n; i++) {
  const row = new Array(m);
  for (let j = 0; j < m; j++) row[j] = String(a[i] * b[j]);
  out.push(row.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
