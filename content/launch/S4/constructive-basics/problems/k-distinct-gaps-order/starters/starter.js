const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
const out = [];
for (let c = 0; c < t; c++) {
  const n = data[pos++], k = data[pos++];
  // TODO: build an order of the tiles 1..n whose hops take exactly k different values
  // and push it to out as one line
}
process.stdout.write(out.join("\n") + "\n");
