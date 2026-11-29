// n can be 10^18, far above Number.MAX_SAFE_INTEGER (2^53 - 1), so n is a BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  let n = BigInt(data[1 + i]);
  let steps = 0;
  while (n > 1n) {
    steps++;
    if (n % 2n === 0n) n /= 2n;
    else n -= 1n;
  }
  out.push(String(steps));
}
process.stdout.write(out.join("\n") + "\n");
