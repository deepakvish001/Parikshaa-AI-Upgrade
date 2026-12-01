// Walk down from y - 1 (stop at 1) and up from y + 1 (ends by 9012).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
function distinct(v) {
  const s = String(v);
  return new Set(s).size === s.length;
}
const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  const y = Number(data[k]);
  let p = y - 1;
  while (p >= 1 && !distinct(p)) p--;
  let q = y + 1;
  while (!distinct(q)) q++;
  out.push(`${p >= 1 ? p : -1} ${q}`);
}
process.stdout.write(out.join("\n") + "\n");
