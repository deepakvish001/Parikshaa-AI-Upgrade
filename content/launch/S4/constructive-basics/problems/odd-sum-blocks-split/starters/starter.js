const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
const out = [];
for (let c = 0; c < t; c++) {
  const n = data[pos++], k = data[pos++];
  const a = data.slice(pos, pos + n);
  pos += n;
  // TODO: push "NO", or "YES" and a line with the k right ends, to out
}
process.stdout.write(out.join("\n") + "\n");
