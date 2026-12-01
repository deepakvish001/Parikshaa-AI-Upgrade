const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const d = [], r = [];   // the change days (strictly increasing) and the rate that starts on each
for (let i = 0; i < n; i++) {
  d.push(data[pos++]);
  r.push(data[pos++]);
}
const out = [];
for (let k = 0; k < q; k++) {
  const t = data[pos++];
  out.push(0);   // TODO: the rate in force on day t, or -1
}
process.stdout.write(out.join("\n") + "\n");
