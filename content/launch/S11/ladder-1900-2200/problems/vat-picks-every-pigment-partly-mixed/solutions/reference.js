const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// vats are masks below 2^k. Return the number of well shaded groups mod 1000000007.
function countPicks(k, vats) {
  const MOD = 1000000007;
  const worth = [0];
  for (let i = 1; i <= vats.length; i++) worth.push((2 * worth[i - 1] + 1) % MOD);
  const counts = new Int32Array(1 << k);
  for (const v of vats) counts[v]++;
  const solve = (table) => {
    if (table.length === 1) return worth[table[0]];
    const half = table.length >> 1;
    const low = table.subarray(0, half), high = table.subarray(half);
    const both = low.map((x, i) => x + high[i]);
    return (solve(both) - solve(low) - solve(high)) % MOD;
  };
  return (solve(counts) % MOD + MOD) % MOD;
}

console.log(countPicks(data[0], data.slice(2)));
