const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countPlans(n, g, p, needs, earns) {
  const mod = 1000000007;
  const ways = Array.from({ length: g + 1 }, () => new Int32Array(p + 1));
  ways[0][0] = 1;
  for (let k = 0; k < n; k++) {
    const need = needs[k];
    const earn = earns[k];
    for (let w = g; w >= need; w--) {
      const old = ways[w - need];
      for (let q = 0; q <= p; q++) {
        const t = Math.min(p, q + earn);
        ways[w][t] = (ways[w][t] + old[q]) % mod;
      }
    }
  }
  let total = 0;
  for (let w = 0; w <= g; w++) total = (total + ways[w][p]) % mod;
  return total;
}

const [n, g, p] = data;
console.log(countPlans(n, g, p, data.slice(3, 3 + n), data.slice(3 + n, 3 + 2 * n)));
