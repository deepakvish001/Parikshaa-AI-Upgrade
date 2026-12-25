const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestGame(n, budget, games) {
  let best = -1;
  for (let i = 0; i < n; i++) {
    const g = games[i];
    if (g.price > budget) continue;
    if (best === -1 || g.stars > games[best - 1].stars || (g.stars === games[best - 1].stars && g.price < games[best - 1].price)) {
      best = i + 1;
    }
  }
  return best;
}

const [n, budget] = data;
const games = [];
for (let i = 0; i < n; i++) games.push({ price: data[2 + 2 * i], stars: data[3 + 2 * i] });
console.log(bestGame(n, budget, games));
