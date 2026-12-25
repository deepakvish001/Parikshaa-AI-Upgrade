const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map((v) => BigInt(v));
const MOD = 1000000007;

// n and m are BigInt. Return [coupons to pull or -1n, number of largest dull sets mod MOD].
function couponDraw(n, m) {
  const full = n / m;
  const rest = Number(n % m);
  const k = Number(m);
  const some = full > 0n;
  const fullMod = Number(full % BigInt(MOD));
  const times = (x, y) => (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
  let ways = some ? fullMod : 1;
  let pairs = 0;
  let extra = 0;
  for (let r = 1; 2 * r < k; r++) {
    const a = r <= rest ? 1 : 0;
    const b = k - r <= rest ? 1 : 0;
    pairs++;
    extra += Math.max(a, b);
    if (a === b && (some || a > 0)) ways = (ways * 2) % MOD;
  }
  let size = BigInt(pairs) * full + BigInt(extra) + (some ? 1n : 0n);
  if (k % 2 === 0) {
    const more = k / 2 <= rest ? 1 : 0;
    if (some || more > 0) {
      size += 1n;
      ways = times(ways, (fullMod + more) % MOD);
    }
  }
  return [size === n ? -1n : size + 1n, ways];
}

const [need, ways] = couponDraw(data[0], data[1]);
console.log(need.toString() + " " + ways);
