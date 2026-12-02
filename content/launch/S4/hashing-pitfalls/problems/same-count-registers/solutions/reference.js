const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let p = 0;
const n = Number(data[p++]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[p++]));
const m = Number(data[p++]);
const b = [];
for (let i = 0; i < m; i++) b.push(Number(data[p++]));
// 1 map of differences: +1 for every token entry, -1 for every plate entry.
const diff = new Map();
for (const x of a) diff.set(x, (diff.get(x) || 0) + 1);
for (const x of b) diff.set(x, (diff.get(x) || 0) - 1);
let smallest = -1;
for (const [x, d] of diff) {
  if (d !== 0 && (smallest === -1 || x < smallest)) smallest = x;
}
process.stdout.write(smallest === -1 ? "YES\n" : "NO " + smallest + "\n");
