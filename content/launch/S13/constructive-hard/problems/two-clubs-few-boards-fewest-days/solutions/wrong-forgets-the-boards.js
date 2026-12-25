const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// games[i] = [x, y], both from 1. Return [number of days, array with the day of each game].
function planDays(a, b, k, games) {
  const m = games.length;
  const ends = games.map(([x, y]) => [x - 1, a + y - 1]);
  const load = new Array(a + b).fill(0);
  let days = Math.ceil(m / k);
  for (const [u, v] of ends) days = Math.max(days, ++load[u], ++load[v]);
  const at = Array.from({ length: a + b }, () => new Int32Array(days).fill(-1));
  const day = new Array(m).fill(-1);
  // the games of days p and q that hang together, from player x who is free on day q
  const walk = (x, p, q) => {
    const path = [];
    let now = p;
    while (at[x][now] >= 0) {
      const game = at[x][now];
      path.push(game);
      x = ends[game][0] + ends[game][1] - x;
      now = p + q - now;
    }
    return path;
  };
  const turn = (path, p, q) => {
    for (const g of path) for (const x of ends[g]) at[x][day[g]] = -1;
    for (const g of path) {
      day[g] = p + q - day[g];
      for (const x of ends[g]) at[x][day[g]] = g;
    }
  };
  for (let i = 0; i < m; i++) {
    const [u, v] = ends[i];
    const p = at[u].indexOf(-1);
    const q = at[v].indexOf(-1);
    if (at[v][p] >= 0) turn(walk(v, p, q), p, q);
    day[i] = p;
    at[u][p] = i;
    at[v][p] = i;
  }
  const held = new Array(days).fill(0);
  for (const d of day) held[d]++;
  let q = 0;
  for (let p = 0; p < days; p++) {
    while (held[p] > k && held[p] > m) {
      while (held[q] >= k) q++;
      for (let x = 0; x < a && held[p] > k && held[q] < k; x++) {
        if (at[x][p] < 0 || at[x][q] >= 0) continue;
        const path = walk(x, p, q);
        if (path.length % 2 === 1) {
          turn(path, p, q);
          held[p]--;
          held[q]++;
        }
      }
    }
  }
  return [days, day.map((d) => d + 1)];
}

const [a, b, m, k] = data;
const games = [];
for (let i = 0; i < m; i++) games.push([data[4 + 2 * i], data[5 + 2 * i]]);
const [days, day] = planDays(a, b, k, games);
console.log(days + "\n" + day.join(" "));
