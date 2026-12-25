const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// noise[i][j] is the noise of room j on evening i. Return the smallest total.
function leastNoise(noise) {
  let best = 0;
  let second = 0;
  let room = -1;
  for (const row of noise) {
    let low = Infinity;
    let low2 = Infinity;
    let at = -1;
    for (let j = 0; j < row.length; j++) {
      const total = row[j] + (j === room ? second : best);
      if (total < low) {
        low2 = low;
        low = total;
        at = j;
      } else if (total < low2) {
        low2 = total;
      }
    }
    best = low;
    second = low2;
    room = at;
  }
  return best;
}

const [n, m] = data;
const noise = [];
for (let i = 0; i < n; i++) noise.push(data.slice(2 + i * m, 2 + (i + 1) * m));
console.log(String(leastNoise(noise)));
