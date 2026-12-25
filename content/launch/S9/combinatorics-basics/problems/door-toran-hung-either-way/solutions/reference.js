const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countTorans(k, s) {
  const MOD = 1000000007;
  const mul = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
  const n = s.length;
  let oneWay = 1, bothWays = 1, palins = 1;
  for (let i = 0; i < n; i++) {
    const a = s[i], b = s[n - 1 - i];
    if (a === "?") oneWay = mul(oneWay, k);
    const ways = a === "?" && b === "?" ? k : a === b || a === "?" || b === "?" ? 1 : 0;
    bothWays = mul(bothWays, ways);
    if (i <= n - 1 - i) palins = mul(palins, ways);
  }
  return mul((2 * oneWay - bothWays + palins + MOD) % MOD, (MOD + 1) / 2);
}

console.log(countTorans(Number(data[1]), data[2]));
