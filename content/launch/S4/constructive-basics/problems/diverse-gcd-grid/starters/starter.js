const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const r = data[pos++], c = data[pos++];
  // TODO: push "0", or the r rows of the board (c numbers each), to out
}
process.stdout.write(out.join("\n") + "\n");
