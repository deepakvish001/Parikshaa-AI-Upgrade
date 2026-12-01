const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const m = Number(data[pos++]);
  const seen = new Set();
  for (let i = 0; i < n; i++) seen.add(data[pos++]);
  const d = seen.size;
  // 1 change adds a new design only if d < n and d < m.
  out.push(String(Math.min(d + 1, n, m)));
}
process.stdout.write(out.join("\n") + "\n");
