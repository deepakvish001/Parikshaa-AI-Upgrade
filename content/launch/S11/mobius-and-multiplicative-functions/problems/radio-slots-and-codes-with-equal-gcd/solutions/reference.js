const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countEchoPairs(codes) {
  const n = codes.length;
  const TOP = 100001;
  const mu = new Int32Array(TOP);
  const count = new Int32Array(TOP);
  const divisors = Array.from({ length: TOP }, () => []);
  mu[1] = 1;
  for (let d = 1; d < TOP; d++) {
    for (let x = 2 * d; x < TOP; x += d) mu[x] -= mu[d];
    if (mu[d]) for (let x = d; x < TOP; x += d) divisors[x].push(d);
  }
  let total = 0;
  for (let g = 1; g <= n; g++) {
    const limit = Math.floor(n / g);
    const value = new Int32Array(limit + 1);
    let members = 0;
    for (let k = 1; k <= limit; k++)
      if (codes[k * g - 1] % g === 0) {
        value[k] = codes[k * g - 1] / g;
        members++;
      }
    if (members < 2) continue;
    for (let d = 1; d <= limit; d++) {
      if (!mu[d]) continue;
      const group = [];
      for (let k = d; k <= limit; k += d) if (value[k]) group.push(value[k]);
      if (group.length < 2) continue;
      let pairs = 0;
      for (const v of group)
        for (const e of divisors[v]) {
          pairs += mu[e] * count[e];
          count[e]++;
        }
      total += mu[d] * pairs;
      for (const v of group) for (const e of divisors[v]) count[e] = 0;
    }
  }
  return total;
}

console.log(String(countEchoPairs(data.slice(1, 1 + data[0]))));
