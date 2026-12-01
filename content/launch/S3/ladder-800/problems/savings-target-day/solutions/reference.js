const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const s = Number(data[pos++]);
  const a = data.slice(pos, pos + n).map(Number);
  const b = data.slice(pos + n, pos + 2 * n).map(Number);
  pos += 2 * n;
  let diya = 0, aarav = s, day = -1;
  for (let i = 0; i < n; i++) {
    diya += a[i];
    aarav += b[i];
    if (diya >= aarav) { day = i + 1; break; } // at least as much: >=
  }
  out.push(String(day));
}
process.stdout.write(out.join("\n") + "\n");
