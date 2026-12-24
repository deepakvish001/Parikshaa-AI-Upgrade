const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countBorders(n, L, len) {
  const MOD = 1000000007;
  const ending = Array.from({ length: L + 1 }, () => new Int32Array(n));
  const total = new Array(L + 1).fill(0);
  for (let t = 1; t <= L; t++) {
    let sum = 0;
    for (let i = 0; i < n; i++) {
      if (len[i] === t) ending[t][i] = 1;
      else if (len[i] < t) ending[t][i] = (total[t - len[i]] - ending[t - len[i]][i] + MOD) % MOD;
      sum += ending[t][i];
    }
    total[t] = sum % MOD;
  }
  return total[L];
}

console.log(countBorders(data[0], data[1], data.slice(2)));
