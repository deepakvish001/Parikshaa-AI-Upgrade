const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return -1 if a < b^d, 0 if a == b^d, 1 if a > b^d. a and b pass 2^53, so we use BigInt.
function compareWithPower(a, b, d) {
  let p = 1n;
  for (let i = 0; i < d; i++) {
    if (p > a / b) return -1; // p * b would pass a
    p *= b;
  }
  if (p === a) return 0;
  return a > p ? 1 : -1;
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const a = BigInt(data[1 + 3 * q]), b = BigInt(data[2 + 3 * q]), d = Number(data[3 + 3 * q]);
  const r = compareWithPower(a, b, d);
  out.push(r < 0 ? "ROOT" : r === 0 ? "EVEN" : "LEAVES");
}
process.stdout.write(out.join("\n") + "\n");
