const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countPostage(s, value, stock) {
  const mod = 1000000007;
  const ways = new Array(s + 1).fill(0);
  ways[0] = 1;
  for (let i = 0; i < value.length; i++) {
    const v = value[i], width = (stock[i] + 1) * v;
    const run = ways.slice();
    for (let total = v; total <= s; total++) run[total] = (run[total] + run[total - v]) % mod;
    for (let total = s; total >= 0; total--) {
      const out = total >= width ? run[total - width] : 0;
      ways[total] = (run[total] - out + mod) % mod;
    }
    ways[0] = 1;
  }
  return ways[s];
}

const [n, s] = data;
const value = [], stock = [];
for (let i = 0; i < n; i++) {
  value.push(data[2 + 2 * i]);
  stock.push(data[3 + 2 * i]);
}
console.log(countPostage(s, value, stock));
