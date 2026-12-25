const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a singers and b drummers. Return the number of splits modulo 1000000007.
function countLineups(a, b) {
  const mod = 1000000007;
  const mul = (x, y) => (((x * (y >>> 16)) % mod) * 65536 + x * (y & 65535)) % mod;
  const top = Math.max(a, b);
  const row = new Array(top + 1).fill(0);
  let first = null, second = null;
  row[0] = 1;
  for (let n = 1; n <= top; n++) {
    for (let k = n; k >= 1; k--) row[k] = (k * row[k] + row[k - 1]) % mod;
    row[0] = 0;
    if (n === a) first = row.slice();
    if (n === b) second = row.slice();
  }
  let total = 0, ways = 1;
  for (let k = 1; k <= Math.min(a, b); k++) {
    ways = mul(ways, k);
    total = (total + mul(mul(ways, first[k]), second[k])) % mod;
  }
  return total;
}

console.log(String(countLineups(data[0], data[1])));
