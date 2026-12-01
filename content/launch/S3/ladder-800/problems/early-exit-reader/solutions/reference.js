const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const p = Number(data[pos++]);
  const start = pos;
  pos += n; // move past all n marks first
  let first = 0;
  for (let i = 0; i < n; i++) {
    if (Number(data[start + i]) < p) { first = i + 1; break; }
  }
  out.push(String(first));
}
process.stdout.write(out.join("\n") + "\n");
