const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = Float64Array.from(data.slice(1, 1 + n)).sort();
// After sorting, equal codes stand together. Each run of equal codes is 1 group [count, code].
const groups = [];
for (let i = 0; i < n; ) {
  let j = i;
  while (j < n && a[j] === a[i]) j++;
  groups.push([j - i, a[i]]);
  i = j;
}
// More slips first; on an equal count, the smaller code first.
groups.sort((x, y) => y[0] - x[0] || x[1] - y[1]);
const out = [];
for (const [c, v] of groups) for (let t = 0; t < c; t++) out.push(v);
process.stdout.write(out.join(" ") + "\n");
