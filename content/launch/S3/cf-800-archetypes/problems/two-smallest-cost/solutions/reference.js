// Fix a cheapest item m; its partner is the cheapest item from another stall.
// Prices are at most 2*10^9, so a sum stays far below 2^53: plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const a = new Array(n), c = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
  for (let i = 0; i < n; i++) c[i] = Number(data[pos++]);
  let m = 0;
  for (let i = 1; i < n; i++) if (a[i] < a[m]) m = i;
  let best = -1;
  for (let i = 0; i < n; i++) {
    if (c[i] !== c[m] && (best === -1 || a[i] < best)) best = a[i];
  }
  out.push(best === -1 ? "-1" : String(a[m] + best));
}
process.stdout.write(out.join("\n") + "\n");
