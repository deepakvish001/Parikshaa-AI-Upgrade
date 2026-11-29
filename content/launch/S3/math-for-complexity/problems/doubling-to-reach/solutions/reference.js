// a and b reach 10^18, far above Number.MAX_SAFE_INTEGER (2^53 - 1), so read them as BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  let a = BigInt(data[1 + 2 * i]);
  const b = BigInt(data[2 + 2 * i]);
  let k = 0;
  while (a < b) {
    a *= 2n;
    k++;
  }
  out.push(String(k));
}
process.stdout.write(out.join("\n") + "\n");
