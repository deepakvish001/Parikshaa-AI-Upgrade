const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastLoss(S, c, u, s, v) {
  const best = new Array(S + 1).fill(Infinity);
  best[0] = 0;
  for (let i = 0; i < c.length; i++)
    for (let freed = S; freed >= 0; freed--) {
      const now = best[freed];
      if (now === Infinity) continue;
      let to = Math.min(S, freed + c[i]);
      best[to] = Math.min(best[to], now + u[i]);
      to = Math.min(S, freed + s[i]);
      best[to] = Math.min(best[to], now + v[i]);
    }
  return best[S] === Infinity ? -1 : best[S];
}

const n = data[0];
const col = (k) => Array.from({ length: n }, (_, i) => data[2 + 4 * i + k]);
console.log(String(leastLoss(data[1], col(0), col(1), col(2), col(3))));
