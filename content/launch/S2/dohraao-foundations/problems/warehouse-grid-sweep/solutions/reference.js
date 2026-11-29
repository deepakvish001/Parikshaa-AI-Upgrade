const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const n = Number(data[0]), m = Number(data[1]);
let pos = 2;
// One sweep over the grid fills both kinds of totals. Box 0 is unused.
// Totals reach 2*10^14, still exact in a JavaScript number (safe up to about 9*10^15).
const rowTotal = new Array(n + 1).fill(0);
const colTotal = new Array(m + 1).fill(0);
for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= m; j++) {
    const x = Number(data[pos++]);
    rowTotal[i] += x;
    colTotal[j] += x;
  }
}
const q = Number(data[pos++]);
const out = [];
for (let k = 0; k < q; k++) {
  const kind = data[pos], idx = Number(data[pos + 1]);
  pos += 2;
  out.push(String(kind === "R" ? rowTotal[idx] : colTotal[idx]));
}
process.stdout.write(out.join("\n") + "\n");
