const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// teams holds [l, r, v]. Return the longest run of safe slots.
function longestCovered(n, need, teams) {
  const change = new Array(n + 2).fill(0);
  for (const [l, r, v] of teams) {
    change[l] += v;
    change[r + 1] -= v;
  }
  let now = 0, run = 0, best = 0;
  for (let slot = 1; slot <= n; slot++) {
    now += change[slot];
    run = now >= need ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
}

const n = data[0], q = data[1], need = data[2];
const teams = [];
for (let j = 0; j < q; j++) teams.push(data.slice(3 + 3 * j, 6 + 3 * j));
console.log(String(longestCovered(n, need, teams)));
