const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++], k = data[pos++];
  const a = data.slice(pos, pos + n);
  pos += n;
  let best = 0;   // TODO: the shortest stretch with OR >= k, or -1
  out.push(best);
}
process.stdout.write(out.join("\n") + "\n");
