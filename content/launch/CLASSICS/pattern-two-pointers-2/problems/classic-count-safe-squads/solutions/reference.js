const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of safe squads modulo 998244353.
function countSquads(speed, limit) {
  const MOD = 998244353;
  const a = Float64Array.from(speed).sort();
  const n = a.length;
  const power = new Array(n).fill(1);
  for (let k = 1; k < n; k++) power[k] = (power[k - 1] * 2) % MOD;
  let i = 0;
  let j = n - 1;
  let total = 0;
  while (i <= j) {
    if (a[i] + a[j] <= limit) {
      total = (total + power[j - i]) % MOD;
      i++;
    } else {
      j--;
    }
  }
  return total;
}

console.log(countSquads(data.slice(2), data[1]));
