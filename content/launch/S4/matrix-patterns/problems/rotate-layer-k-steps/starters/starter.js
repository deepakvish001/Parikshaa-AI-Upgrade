const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1], k = data[2];
const g = data.slice(3, 3 + n * m);   // g[i * m + j]
// TODO: turn every ring k steps clockwise
const out = [];
for (let i = 0; i < n; i++) out.push(g.slice(i * m, i * m + m).join(" "));
process.stdout.write(out.join("\n") + "\n");
