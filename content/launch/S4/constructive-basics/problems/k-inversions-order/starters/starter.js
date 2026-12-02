const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
const out = [];
for (let c = 0; c < t; c++) {
  const n = data[pos++], k = data[pos++];
  // TODO: build a line of 1..n with exactly k out-of-order pairs, or -1
  out.push("");
}
process.stdout.write(out.join("\n") + "\n");
