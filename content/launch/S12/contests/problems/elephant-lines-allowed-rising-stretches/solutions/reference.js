const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;

// a * b % MOD without leaving exact integers
function times(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}
function countLineups(n, sizes) {
  const allowed = new Array(n + 1).fill(0), weight = new Array(n + 1).fill(0);
  for (const s of sizes) allowed[s] = 1;
  for (let size = 1; size <= n; size++) {
    let value = allowed[size];
    for (let j = 1; j < size; j++) if (allowed[j]) value = (value + MOD - weight[size - j]) % MOD;
    weight[size] = value;
  }
  const fact = [1], inverse = new Array(n + 1);
  for (let i = 1; i <= n; i++) fact.push(times(fact[i - 1], i));
  let base = fact[n], power = MOD - 2, result = 1;
  while (power > 0) {
    if (power & 1) result = times(result, base);
    base = times(base, base);
    power >>>= 1;
  }
  inverse[n] = result;
  for (let i = n; i > 0; i--) inverse[i - 1] = times(inverse[i], i);
  const share = weight.map((w, s) => times(w, inverse[s]));
  const ways = [1];
  for (let length = 1; length <= n; length++) {
    let value = 0;
    for (let s = 1; s <= length; s++) value = (value + times(share[s], ways[length - s])) % MOD;
    ways.push(value);
  }
  return times(ways[n], fact[n]);
}

console.log(countLineups(data[0], data.slice(2)));
