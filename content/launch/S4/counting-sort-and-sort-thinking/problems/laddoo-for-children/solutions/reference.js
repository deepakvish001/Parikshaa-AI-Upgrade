const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1];
const h = Float64Array.from(data.slice(2, 2 + n)).sort();           // least hungry first
const s = Float64Array.from(data.slice(2 + n, 2 + n + m)).sort();   // smallest laddoo first
let fed = 0;
for (let j = 0; j < m; j++) {
  if (fed < n && s[j] >= h[fed]) fed++;
}
process.stdout.write(fed + "\n");
