const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// counts[k] is how many times letter number k (a = 0, b = 1, ...) appears in the whole grid.
function letterCounts(g) {
  const counts = new Array(26).fill(0);
  for (let r = 0; r < g.length; r++) {
    for (let c = 0; c < g[r].length; c++) {
      const k = g[r].charCodeAt(c) - 97;
      counts[k]++;
    }
  }
  return counts;
}

// Start from a, and move only on a strictly bigger count: a tie keeps the earlier letter.
function bestLetter(counts) {
  let best = 0;
  for (let k = 1; k < 26; k++) {
    if (counts[k] > counts[best]) best = k;
  }
  return best;
}

const n = Number(data[0]);
const g = [];
for (let r = 0; r < n; r++) g.push(data[2 + r]);
const counts = letterCounts(g);
const best = bestLetter(counts);
process.stdout.write(String.fromCharCode(97 + best) + " " + counts[best] + "\n");
