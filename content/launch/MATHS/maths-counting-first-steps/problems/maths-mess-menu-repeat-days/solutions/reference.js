const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// n days, k dishes. Return the plans with a neighbouring repeat, modulo 1000000007.
function countRepeatPlans(n, k) {
  const mod = 1000000007;
  let every = 1;
  let none = 1;
  for (let day = 1; day <= n; day++) {
    every = (every * k) % mod;
    none = (none * (day === 1 ? k : k - 1)) % mod;
  }
  return (every - none + mod) % mod;
}

console.log(String(countRepeatPlans(data[0], data[1])));
