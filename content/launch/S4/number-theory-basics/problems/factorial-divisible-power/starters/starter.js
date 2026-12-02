const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// n goes up to 10^18, past 2^53: read it with BigInt(...).
const q = Number(data[0]);
const out = [];
for (let j = 0; j < q; j++) {
  const n = BigInt(data[1 + 2 * j]);
  const m = Number(data[2 + 2 * j]);
  out.push("0");   // TODO: the largest k such that m^k divides n!
}
process.stdout.write(out.join("\n") + "\n");
