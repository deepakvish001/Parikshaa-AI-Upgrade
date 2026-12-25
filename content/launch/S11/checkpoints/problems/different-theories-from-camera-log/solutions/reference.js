const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// log holds the n place codes. Return the count modulo 1000000007.
function countTheories(n, log) {
  const mod = 1000000007;
  const end = new Array(100001).fill(0);
  let total = 0;
  for (const code of log) {
    const fresh = (1 + total - end[code] + mod) % mod;
    total = (total - end[code] + fresh + mod) % mod;
    end[code] = fresh;
  }
  return total;
}

console.log(String(countTheories(data[0], data.slice(1))));
