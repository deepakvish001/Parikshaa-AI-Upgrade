// Times reach 10^18, past 2^53, so the arithmetic is done with BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const g = BigInt(data[0]);
const y = BigInt(data[1]);
const r = BigInt(data[2]);
const q = Number(data[3]);
const cycle = g + y + r;
const out = [];
for (let j = 0; j < q; j++) {
  const p = BigInt(data[4 + j]) % cycle;
  out.push(p < g ? "0" : String(cycle - p));
}
process.stdout.write(out.join("\n") + "\n");
