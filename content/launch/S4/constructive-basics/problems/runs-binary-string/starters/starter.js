const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
const out = [];
for (let c = 0; c < t; c++) {
  const a = data[pos++], b = data[pos++], x = data[pos++];
  // TODO: build a string of a zeros and b ones with exactly x changes, or -1
  out.push("");
}
process.stdout.write(out.join("\n") + "\n");
