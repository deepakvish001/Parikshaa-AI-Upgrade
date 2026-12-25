const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const ways = new Array(10).fill(0);

function walk(at, used, length, weight) {
  ways[length] += weight;
  for (let to = 0; to < 9; to++) {
    if ((used >> to) & 1) continue;
    const over = (Math.floor(at / 3) + Math.floor(to / 3)) % 2 === 0 && ((at % 3) + (to % 3)) % 2 === 0;
    if (over && !((used >> ((at + to) / 2)) & 1)) continue;
    walk(to, used | (1 << to), length + 1, weight);
  }
}

// Return how many patterns have between m and n dots.
function countPatterns(m, n) {
  if (ways[1] === 0) {
    walk(0, 1 << 0, 1, 4);
    walk(1, 1 << 1, 1, 4);
    walk(4, 1 << 4, 1, 1);
  }
  let total = 0;
  for (let length = m; length <= n; length++) total += ways[length];
  return total;
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(countPatterns(data[1 + 2 * i], data[2 + 2 * i]));
console.log(out.join("\n"));
