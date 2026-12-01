const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const t = new Int32Array(n);
for (let i = 0; i < n; i++) t[i] = Number(data[1 + i]);
t.sort(); // a typed array sorts by number, not as text
// After sorting, a missing number can only sit between 2 neighbours a < b: it is a + 1 .. b - 1.
const out = [];
for (let i = 1; i < n; i++) {
  for (let x = t[i - 1] + 1; x < t[i]; x++) out.push(x);
}
process.stdout.write((out.length > 0 ? out.join(" ") : "NONE") + "\n");
