const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
const out = [];
for (let c = 0; c < t; c++) {
  const n = data[pos++];
  const q = data.slice(pos, pos + n);
  pos += n;
  // TODO: an order of the tickets 1..n whose running maximum is q, or -1
  out.push("");
}
process.stdout.write(out.join("\n") + "\n");
