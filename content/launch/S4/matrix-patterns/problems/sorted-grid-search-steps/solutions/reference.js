const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let p = 0;
const n = Number(data[p++]), m = Number(data[p++]);
// n * m <= 10^5, so one flat array: cell (r, c) is a[r * m + c], 0-based.
const a = new Array(n * m);
for (let i = 0; i < n * m; i++) a[i] = Number(data[p++]);
const q = Number(data[p++]);
const out = [];
for (let k = 0; k < q; k++) {
  const x = Number(data[p++]);
  let r = 0, c = m - 1;
  while (r < n && c >= 0) {
    const v = a[r * m + c];
    if (v === x) break;
    if (v > x) c--;
    else r++;
  }
  out.push(r < n && c >= 0 ? (r + 1) + " " + (c + 1) : "NOT FOUND");
}
process.stdout.write(out.join("\n") + "\n");
