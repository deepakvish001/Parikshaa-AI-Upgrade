const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
const out = [];
for (let c = 0; c < t; c++) {
  const n = data[pos++];
  const q = data.slice(pos, pos + n);
  pos += n;
  let bad = false;
  for (let i = 1; i < n; i++) if (q[i] < q[i - 1]) { bad = true; break; }
  if (bad) { out.push("-1"); continue; }
  const isRec = new Uint8Array(n + 2);
  isRec[q[0]] = 1;
  for (let i = 1; i < n; i++) if (q[i] > q[i - 1]) isRec[q[i]] = 1;
  const p = new Array(n);
  let v = 1, stuck = false;
  for (let i = 0; i < n; i++) {
    if (i === 0 || q[i] > q[i - 1]) { p[i] = q[i]; continue; }
    while (v <= n && isRec[v]) v++;
    if (v >= q[i]) { stuck = true; break; }
    p[i] = v++;
  }
  out.push(stuck ? "-1" : p.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
