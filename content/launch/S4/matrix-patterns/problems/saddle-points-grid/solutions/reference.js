const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1];
// stall (i, j) is data[2 + i * m + j]
const at = (i, j) => data[2 + i * m + j];
const rowMin = new Array(n).fill(Infinity);
const colMax = new Array(m).fill(-Infinity);
for (let i = 0; i < n; i++) {
  for (let j = 0; j < m; j++) {
    const v = at(i, j);
    if (v < rowMin[i]) rowMin[i] = v;
    if (v > colMax[j]) colMax[j] = v;
  }
}
const out = [];
for (let i = 0; i < n; i++) {
  for (let j = 0; j < m; j++) {
    const v = at(i, j);
    if (v === rowMin[i] && v === colMax[j]) out.push(`${i + 1} ${j + 1}`);
  }
}
if (out.length === 0) out.push("NONE");
process.stdout.write(out.join("\n") + "\n");
