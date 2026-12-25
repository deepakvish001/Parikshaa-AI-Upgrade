const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mostWins(n, m, d, h, v) {
  h = Int32Array.from(h).sort();
  v = Int32Array.from(v).sort();
  let wins = 0;
  for (const x of h) {
    if (wins < m && x - v[wins] >= d) wins++;
  }
  return wins;
}

const [n, m, d] = data;
console.log(mostWins(n, m, d, data.slice(3, 3 + n), data.slice(3 + n)));
