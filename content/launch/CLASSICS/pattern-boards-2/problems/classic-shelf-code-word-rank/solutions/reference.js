const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the position of word among all arrangements of its letters, modulo 1000000007.
function wordRank(word) {
  const MOD = 1000000007;
  const mul = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
  const n = word.length;
  const inv = new Array(n + 2).fill(1);
  for (let i = 2; i <= n; i++) inv[i] = mul(MOD - Math.floor(MOD / i), inv[MOD % i]);
  const left = new Array(26).fill(0);
  let ways = 1;
  for (let i = 0; i < n; i++) {
    const c = word.charCodeAt(i) - 97;
    left[c]++;
    ways = mul(mul(ways, i + 1), inv[left[c]]);
  }
  let rank = 1;
  for (let i = 0; i < n; i++) {
    const c = word.charCodeAt(i) - 97;
    const size = n - i;
    let smaller = 0;
    for (let d = 0; d < c; d++) smaller += left[d];
    rank = (rank + mul(mul(ways, smaller), inv[size])) % MOD;
    ways = mul(mul(ways, left[c]), inv[size]);
    left[c]--;
  }
  return rank;
}

console.log(String(wordRank(data[0])));
