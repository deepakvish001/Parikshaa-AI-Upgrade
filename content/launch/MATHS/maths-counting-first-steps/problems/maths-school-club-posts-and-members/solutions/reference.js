const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// n students, a club of k, of which d hold named posts. Return the number of clubs modulo 1000000007.
function countClubs(n, k, d) {
  const mod = 1000000007;
  if (k > n) return 0;
  const freeCount = n - d;
  const row = new Array(freeCount + 1).fill(0);
  row[0] = 1;
  for (let i = 1; i <= freeCount; i++)
    for (let j = i; j > 0; j--) row[j] = (row[j] + row[j - 1]) % mod;
  let ways = row[k - d];
  for (let post = 0; post < d; post++) ways = (ways * (n - post)) % mod;
  return ways;
}

console.log(String(countClubs(data[0], data[1], data[2])));
