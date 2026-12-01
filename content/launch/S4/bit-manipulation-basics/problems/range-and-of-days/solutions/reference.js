const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// l and r reach 10^18, past 2^53, so they are BigInts.
const q = Number(data[0]);
const out = [];
let pos = 1;
for (let k = 0; k < q; k++) {
  let l = BigInt(data[pos++]), r = BigInt(data[pos++]);
  let shift = 0n;
  while (l !== r) {
    l >>= 1n;
    r >>= 1n;
    shift += 1n;
  }
  out.push((l << shift).toString());
}
process.stdout.write(out.join("\n") + "\n");
