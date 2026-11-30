// The product (l + r) * (r - l + 1) can reach about 10^18, far above 2^53, so use BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const out = [];
for (let i = 0; i < q; i++) {
  const l = BigInt(data[1 + 2 * i]);
  const r = BigInt(data[2 + 2 * i]);
  const count = r - l + 1n;
  const pair = l + r;
  out.push((pair * count / 2n).toString());
}
process.stdout.write(out.join("\n") + "\n");
