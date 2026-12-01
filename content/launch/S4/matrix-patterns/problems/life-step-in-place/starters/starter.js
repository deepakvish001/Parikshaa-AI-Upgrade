const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]), m = Number(data[1]), t = Number(data[2]);
const g = new Int32Array(n * m);   // g[i * m + j]
for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) g[i * m + j] = data[3 + i].charCodeAt(j) - 48;
// TODO: run t nights, updating g in place
const out = [];
for (let i = 0; i < n; i++) {
  let s = "";
  for (let j = 0; j < m; j++) s += g[i * m + j];
  out.push(s);
}
process.stdout.write(out.join("\n") + "\n");
