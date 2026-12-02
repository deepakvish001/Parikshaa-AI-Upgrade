const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const r = data[pos++], c = data[pos++];
  if (r === 1 && c === 1) {
    out.push("0");
    continue;
  }
  // 1 column: rows 2..r+1, column 1. Otherwise row i gets i, column j gets r + j.
  for (let i = 1; i <= r; i++) {
    const row = [];
    for (let j = 1; j <= c; j++) row.push(c === 1 ? i + 1 : i * (r + j));
    out.push(row.join(" "));
  }
}
process.stdout.write(out.join("\n") + "\n");
