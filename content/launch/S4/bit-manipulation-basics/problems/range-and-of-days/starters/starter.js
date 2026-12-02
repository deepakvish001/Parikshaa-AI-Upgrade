const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// l and r reach 10^18, past 2^53: read them as BigInt.
const q = Number(data[0]);
const out = [];
let pos = 1;
for (let k = 0; k < q; k++) {
  const l = BigInt(data[pos++]), r = BigInt(data[pos++]);
  out.push("0");   // TODO: the AND of every day number from l to r
}
process.stdout.write(out.join("\n") + "\n");
