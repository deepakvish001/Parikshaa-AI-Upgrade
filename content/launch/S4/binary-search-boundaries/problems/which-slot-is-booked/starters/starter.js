const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const s = new Array(n), d = new Array(n);   // booking i + 1 starts at minute s[i] and lasts d[i] minutes
for (let i = 0; i < n; i++) {
  s[i] = data[pos++];
  d[i] = data[pos++];
}
const out = [];
for (let j = 0; j < q; j++) {
  const t = data[pos++];
  out.push(0);   // TODO: the number of the booking that holds minute t, or 0
}
process.stdout.write(out.join("\n") + "\n");
