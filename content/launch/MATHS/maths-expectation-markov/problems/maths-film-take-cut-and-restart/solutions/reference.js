const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// t[v] is the filming time from mark v (t[0] unused); path i goes from a[i] to b[i]. Return the least expected minutes.
function takeMinutes(n, r, t, a, b) {
  const out = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < a.length; i++) out[a[i]].push(b[i]);
  const cost = new Float64Array(n + 1);
  const good = new Float64Array(n + 1);
  let best = Infinity;
  for (;;) {
    cost[n] = 0;
    good[n] = 1;
    for (let v = n - 1; v >= 1; v--) {
      let spend = r, chance = 0;
      if (out[v].length) {
        let sum = 0, wins = 0;
        for (const u of out[v]) {
          sum += cost[u];
          wins += good[u];
        }
        spend = t[v] + sum / out[v].length;
        chance = wins / out[v].length;
        if (v > 1 && best < Infinity && spend - r >= chance * best) {
          spend = r;
          chance = 0;
        }
      }
      cost[v] = spend;
      good[v] = chance;
    }
    const value = cost[1] / good[1];
    if (value >= best * (1 - 1e-12)) return best;
    best = value;
  }
}

const n = data[0], m = data[1], r = data[2];
const t = [0, ...data.slice(3, 2 + n)];
const a = [], b = [];
for (let i = 0; i < m; i++) {
  a.push(data[2 + n + 2 * i]);
  b.push(data[3 + n + 2 * i]);
}
console.log(takeMinutes(n, r, t, a, b).toFixed(6));
