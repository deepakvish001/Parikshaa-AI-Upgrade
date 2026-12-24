const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Match i runs from start[i] to end[i]; g minutes are needed between two matches.
function mostMatches(n, g, start, end) {
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => end[a] - end[b]);
  let taken = 0;
  let freeAt = 0;
  for (const i of order) {
    if (start[i] >= freeAt) {
      taken++;
      freeAt = end[i] + g;
    }
  }
  return taken;
}

const n = data[0];
const start = [];
const end = [];
for (let i = 0; i < n; i++) {
  start.push(data[2 + 2 * i]);
  end.push(data[3 + 2 * i]);
}
console.log(mostMatches(n, data[1], start, end));
