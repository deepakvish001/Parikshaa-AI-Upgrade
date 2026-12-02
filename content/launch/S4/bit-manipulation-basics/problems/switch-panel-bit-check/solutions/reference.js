const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
// x can be up to 2^63 - 1, more than a JavaScript number holds exactly (2^53), so use BigInt.
const x = BigInt(data[0]);
const q = Number(data[1]);
const out = [];
for (let t = 0; t < q; t++) {
  const i = BigInt(data[2 + t]);
  out.push(((x >> i) & 1n) === 1n ? "ON" : "OFF");
}
process.stdout.write(out.join("\n") + "\n");
