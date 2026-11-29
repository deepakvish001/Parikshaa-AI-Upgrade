// n * n reaches 10^18, far above Number.MAX_SAFE_INTEGER (2^53 - 1), so the counts use BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const c = data[1 + 2 * q];
  const n = BigInt(data[2 + 2 * q]);
  let runs = 0n;
  if (c === "A") runs = n;
  else if (c === "B") runs = n * n;
  else if (c === "C") {
    for (let i = 1n; i <= n; i *= 2n) runs += 1n;
  } else runs = (n * (n + 1n)) / 2n;
  out.push(runs.toString());
}
process.stdout.write(out.join("\n") + "\n");
