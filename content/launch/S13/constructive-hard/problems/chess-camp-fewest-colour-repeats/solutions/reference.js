const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// places [white, black] of game t in round r; place n - 1 is the middle
function gameAt(n, r, t) {
  if (t === 0) return r % 2 === 0 ? [n - 1, r] : [r, n - 1];
  const x = (r + t) % (n - 1);
  const y = (r - t + n - 1) % (n - 1);
  return t % 2 === 1 ? [x, y] : [y, x];
}

// first is an array of [white, black]. Return n - 1 rounds, each an array of [white, black].
function planCamp(n, first) {
  const child = new Array(n).fill(0);
  for (let t = 0; t < n / 2; t++) {
    const [w, b] = gameAt(n, 0, t);
    child[w] = first[t][0];
    child[b] = first[t][1];
  }
  const rounds = [];
  for (let r = 0; r < n - 1; r++) {
    const games = [];
    for (let t = 0; t < n / 2; t++) {
      const [w, b] = gameAt(n, r, t);
      games.push([child[w], child[b]]);
    }
    rounds.push(games);
  }
  return rounds;
}

const n = data[0];
const first = [];
for (let i = 1; i <= n; i += 2) first.push([data[i], data[i + 1]]);
const out = [String(n - 2)];
for (const games of planCamp(n, first)) out.push(games.map((g) => g.join(" ")).join(" "));
console.log(out.join("\n"));
