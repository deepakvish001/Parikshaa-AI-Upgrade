const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
// Int32Array sorts by number; a plain array's sort() would compare the heights as strings.
const h = Int32Array.from(data.slice(2, 2 + n)).sort();
let best = h[k - 1] - h[0];
for (let i = 0; i + k - 1 < n; i++) {
  const diff = h[i + k - 1] - h[i];
  if (diff < best) best = diff;
}
process.stdout.write(String(best) + "\n");
