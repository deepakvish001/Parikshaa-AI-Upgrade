const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// sweets[i][j] is the stall in row i, column j. Return [best total, walks modulo 10^9+7].
function bestWalks(sweets) {
  const m = sweets[0].length;
  const best = new Array(m).fill(-1);
  const ways = new Array(m).fill(0);
  for (let i = 0; i < sweets.length; i++) {
    for (let j = 0; j < m; j++) {
      let top = best[j];
      let number = ways[j];
      if (i === 0 && j === 0) {
        top = 0;
        number = 1;
      } else if (j > 0 && best[j - 1] > top) {
        top = best[j - 1];
        number = ways[j - 1];
      } else if (j > 0 && best[j - 1] === top) {
        number = (number + ways[j - 1]) % 1000000007;
      }
      best[j] = top + sweets[i][j];
      ways[j] = number;
    }
  }
  return [best[m - 1], ways[m - 1]];
}

const n = data[0];
const m = data[1];
const sweets = [];
for (let i = 0; i < n; i++) sweets.push(data.slice(2 + i * m, 2 + (i + 1) * m));
console.log(bestWalks(sweets).join(" "));
