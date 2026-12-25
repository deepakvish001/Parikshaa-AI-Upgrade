const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function shareWays(c) {
  const MOD = 1000000007n;
  let every = 1n, one = 1n;
  for (const v of c) {
    const x = BigInt(v);
    every = (every * (((x + 1n) * (x + 2n)) / 2n)) % MOD;
    one = (one * (x + 1n)) % MOD;
  }
  return String((((every - 2n * one + 1n) % MOD) + MOD) % MOD);
}

console.log(shareWays(data.slice(1)));
