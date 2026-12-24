const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// winner[i] won match i + 1. Each query is [t, l, k].
function winMatches(winner, queries) {
  const wins = Array.from({ length: winner.length + 1 }, () => []);
  for (let match = 1; match <= winner.length; match++) wins[winner[match - 1]].push(match);
  return queries.map(([t, l, k]) => {
    const days = wins[t];
    let low = 0;
    let high = days.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (days[mid] < l) low = mid + 1;
      else high = mid;
    }
    const at = low + k - 1;
    return at < days.length ? days[at] : -1;
  });
}

const [n, q] = data;
const winner = data.slice(2, 2 + n);
const queries = [];
for (let i = 0; i < q; i++) queries.push(data.slice(2 + n + 3 * i, 5 + n + 3 * i));
console.log(winMatches(winner, queries).join(" "));
