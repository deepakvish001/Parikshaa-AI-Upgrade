// n * (n - 1) reaches 10^18, past 2^53, so the maths is done in BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = BigInt(data[1 + 2 * tc]);
  const m = BigInt(data[2 + 2 * tc]);
  const allPairs = n * (n - 1n) / 2n;
  const blockPairs = m * (m - 1n) / 2n;
  out.push(String(allPairs - blockPairs));
}
process.stdout.write(out.join("\n") + "\n");
