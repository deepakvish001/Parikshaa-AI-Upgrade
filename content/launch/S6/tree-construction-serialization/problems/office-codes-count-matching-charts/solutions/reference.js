const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of charts modulo 1000000007.
function countCharts(first, second) {
  const mod = 1000000007n;
  const memo = new Map();
  function ways(a, b, size) {
    if (size === 0) return 1n;
    const key = (a * 61 + b) * 61 + size;
    if (memo.has(key)) return memo.get(key);
    let total = 0n;
    for (let k = 0; k < size; k++) {
      if (second[b + k] !== first[a]) continue;
      total = (total + ways(a + 1, b, k) * ways(a + 1 + k, b + k + 1, size - 1 - k)) % mod;
    }
    memo.set(key, total);
    return total;
  }
  return Number(ways(0, 0, first.length));
}

const n = data[0];
console.log(countCharts(data.slice(1, n + 1), data.slice(n + 1)));
