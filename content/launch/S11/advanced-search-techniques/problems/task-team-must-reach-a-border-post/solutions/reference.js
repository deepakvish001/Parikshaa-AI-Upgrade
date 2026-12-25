const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// par[i] is the boss of post i (posts from 1). a and b are 0-based. Return [p, q].
function bestTeam(n, par, a, b) {
  let p = 0;
  let q = 1;
  const sum = new Float64Array(n);
  const cases = new Float64Array(n);
  const people = new Float64Array(n);
  const cost = new Float64Array(n);
  const costA = new Float64Array(n);
  const costB = new Float64Array(n);
  while (true) {
    for (let i = 0; i < n; i++) {
      sum[i] = a[i] * q - b[i] * p;
      cases[i] = a[i];
      people[i] = b[i];
      cost[i] = Infinity;
    }
    let h = 0;
    let ha = 0;
    let hb = 1;
    for (let v = n - 1; v >= 0; v--) {
      const leaf = cost[v] === Infinity;
      h = leaf ? sum[v] : sum[v] - cost[v];
      ha = leaf ? cases[v] : cases[v] - costA[v];
      hb = leaf ? people[v] : people[v] - costB[v];
      if (v === 0) break;
      const u = par[v + 1] - 1;
      let gain = 0;
      let ga = 0;
      let gb = 0;
      if (sum[v] > 0) {
        gain = sum[v];
        ga = cases[v];
        gb = people[v];
        sum[u] += gain;
        cases[u] += ga;
        people[u] += gb;
      }
      if (gain - h < cost[u]) {
        cost[u] = gain - h;
        costA[u] = ga - ha;
        costB[u] = gb - hb;
      }
    }
    if (h <= 0) return [p, q];
    let x = ha;
    let y = hb;
    while (y !== 0) [x, y] = [y, x % y];
    p = ha / x;
    q = hb / x;
  }
}

const n = data[0];
const par = [0, 0, ...data.slice(1, n)];
console.log(bestTeam(n, par, data.slice(n, 2 * n), data.slice(2 * n, 3 * n)).join(" "));
