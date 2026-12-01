// Walk from flag 1; repaint a flag that matches its left neighbour.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const s = data[pos++].split("");
  let changes = 0;
  for (let i = 1; i < n; i++) {
    if (s[i] === s[i - 1]) {
      s[i] = "*";
      changes++;
    }
  }
  out.push(String(changes));
}
process.stdout.write(out.join("\n") + "\n");
