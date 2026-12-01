const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1];
// g[i * m + j] is the book in row i, column j (0-based)
const g = data.slice(2, 2 + n * m);
// TODO: sort every slant (i - j fixed) in increasing order going down
const out = [];
for (let i = 0; i < n; i++) out.push(g.slice(i * m, (i + 1) * m).join(" "));
process.stdout.write(out.join("\n") + "\n");
