// Numbers go up to 10^18, past 2^53, so they are read and computed as BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function xorUpto(n) {
  // f(n) = 0 ^ 1 ^ ... ^ n, a cycle of length 4 in n mod 4.
  const m = n % 4n;
  if (m === 0n) return n;
  if (m === 1n) return 1n;
  if (m === 2n) return n + 1n;
  return 0n;
}

const q = Number(data[0]);
const out = [];
for (let k = 0; k < q; k++) {
  const l = BigInt(data[1 + 2 * k]);
  const r = BigInt(data[2 + 2 * k]);
  out.push((xorUpto(r) ^ xorUpto(l - 1n)).toString());
}
process.stdout.write(out.join("\n") + "\n");
