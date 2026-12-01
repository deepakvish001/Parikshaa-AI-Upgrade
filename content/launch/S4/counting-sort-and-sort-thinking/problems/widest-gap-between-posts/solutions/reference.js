const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const p = new Float64Array(n);
for (let i = 0; i < n; i++) p[i] = Number(data[1 + i]);
p.sort(); // a typed array sorts by number; gaps up to 2 * 10^9 are exact in a double
let best = 0;
for (let i = 1; i < n; i++) {
  const gap = p[i] - p[i - 1];
  if (gap > best) best = gap;
}
process.stdout.write(best + "\n");
