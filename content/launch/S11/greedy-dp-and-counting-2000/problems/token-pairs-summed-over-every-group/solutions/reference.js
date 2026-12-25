const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

// Return the number of pairs added over all groups, modulo 1000000007.
function totalPairs(x, gap) {
  x = Int32Array.from(x).sort();
  let freeWays = 1;
  let freeSum = 0;
  let openWays = 0;
  let openSum = 0;
  const born = [];
  let old = 0;
  for (let i = 0; i < x.length; i++) {
    while (old < i && x[i] - x[old] > gap) {
      freeWays = (freeWays + born[old][0]) % MOD;
      freeSum = (freeSum + born[old][1]) % MOD;
      openWays = (openWays - born[old][0] + MOD) % MOD;
      openSum = (openSum - born[old][1] + MOD) % MOD;
      old++;
    }
    born.push([freeWays, freeSum]);
    const ways = (freeWays + openWays) % MOD;
    const sum = (freeSum + openSum + openWays) % MOD;
    openSum = (openSum + freeSum) % MOD;
    openWays = ways;
    freeWays = ways;
    freeSum = sum;
  }
  return (freeSum + openSum) % MOD;
}

console.log(String(totalPairs(data.slice(2), data[1])));
