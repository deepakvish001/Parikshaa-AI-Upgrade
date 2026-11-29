// n can be 10^18, far above Number.MAX_SAFE_INTEGER (2^53 - 1), so read it as BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  let n = BigInt(data[1 + i]);
  let steps = 0;
  while (n > 1n) {
    n = n / 2n;
    steps++;
  }
  out.push(String(steps));
}
process.stdout.write(out.join("\n") + "\n");
