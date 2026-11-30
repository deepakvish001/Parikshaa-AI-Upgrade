const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return 26 numbers: box k is how many times letter number k (a = 0, b = 1, ...)
// appears in the whole grid g (an array of strings).
function letterCounts(g) {
  const counts = new Array(26).fill(0);
  // TODO: your code here
  return counts;
}

// Return the letter number with the biggest count. On a tie, the earlier letter.
function bestLetter(counts) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const g = [];
for (let r = 0; r < n; r++) g.push(data[2 + r]);
const counts = letterCounts(g);
const best = bestLetter(counts);
process.stdout.write(String.fromCharCode(97 + best) + " " + counts[best] + "\n");
