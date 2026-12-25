const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of ways modulo 998244353.
function countTrios(n, limit, height) {
  const MOD = 998244353;
  const h = [...height].sort((a, b) => a - b);
  const size = limit + 1;
  let ways = new Map([[0, new Float64Array(size)]]);
  ways.get(0)[0] = 1;
  for (let i = 0; i < n; i++) {
    const step = i ? h[i] - h[i - 1] : 0, left = n - i - 1;
    const next = new Map();
    for (const [key, row] of ways) {
      const one = Math.floor(key / 100), two = key % 100;
      const cost = (one + two) * step;
      const put = (a, b, times) => {
        if (2 * a + b > left) return;
        let target = next.get(a * 100 + b);
        if (!target) next.set(a * 100 + b, (target = new Float64Array(size)));
        for (let used = 0; used + cost < size; used++) target[used + cost] = (target[used + cost] + row[used] * times) % MOD;
      };
      put(one + 1, two, 1);
      if (one) put(one - 1, two + 1, one);
      if (two) put(one, two - 1, two);
    }
    ways = next;
  }
  let total = 0;
  for (const v of ways.get(0) || []) total = (total + v) % MOD;
  return total;
}

const [n, limit] = data;
console.log(countTrios(n, limit, data.slice(2)));
