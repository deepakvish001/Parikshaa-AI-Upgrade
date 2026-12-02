const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
// a, b and m go up to 10^18, past 2^53 where JavaScript numbers stop being exact, so BigInt.
// BigInt has no size limit, so a * b (up to 10^36) is exact.
const q = Number(data[0]);
const out = [];
for (let i = 0; i < q; i++) {
  const a = BigInt(data[1 + 3 * i]);
  const b = BigInt(data[2 + 3 * i]);
  const m = BigInt(data[3 + 3 * i]);
  out.push(((a * b) % m).toString());
}
process.stdout.write(out.join("\n") + "\n");
