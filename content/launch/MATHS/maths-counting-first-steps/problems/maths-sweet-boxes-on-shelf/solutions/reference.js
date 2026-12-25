const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// counts[0] is flavour 1. Return the number of shelves modulo 1000000007.
function countShelves(counts) {
  const mod = 1000000007;
  if (counts[0] === 0) return 0;
  const left = counts.slice();
  left[0]--;
  const size = left.reduce((a, b) => a + b, 0);
  const table = [];
  for (let i = 0; i <= size; i++) {
    const row = new Int32Array(i + 1).fill(1);
    for (let j = 1; j < i; j++) row[j] = (table[i - 1][j - 1] + table[i - 1][j]) % mod;
    table.push(row);
  }
  // multiply two remainders without passing 2^53
  const times = (a, b) => (((a * (b >>> 16)) % mod) * 65536 + a * (b & 65535)) % mod;
  let ways = 1;
  let total = 0;
  for (const c of left) {
    total += c;
    ways = times(ways, table[total][c]);
  }
  return ways;
}

console.log(String(countShelves(data.slice(1))));
