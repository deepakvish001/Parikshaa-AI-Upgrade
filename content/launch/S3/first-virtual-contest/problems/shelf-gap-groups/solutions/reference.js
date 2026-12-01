// Sort, then a new shelf starts at the first jar with a[i] - start > d.
// Every value is below 2^53, so plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const d = Number(data[pos++]);
  const a = new Float64Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
  a.sort();
  let shelves = 0, start = 0;
  for (let i = 0; i < n; i++) {
    if (shelves === 0 || a[i] - start > d) {
      shelves++;
      start = a[i];
    }
  }
  out.push(String(shelves));
}
process.stdout.write(out.join("\n") + "\n");
