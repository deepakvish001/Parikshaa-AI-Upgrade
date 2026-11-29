// n can be 10^18, far above Number.MAX_SAFE_INTEGER (2^53 - 1), so use BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  const n = BigInt(data[1 + i]);
  let left = n;
  let rounds = 0;
  while (left > 1n) {
    left = (left + 1n) / 2n;
    rounds++;
  }
  out.push(rounds + " " + (n - 1n).toString());
}
process.stdout.write(out.join("\n") + "\n");
