const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the total length of fence around the field squares.
function fenceLength(land) {
  let total = 0;
  for (let i = 0; i < land.length; i++) {
    for (let j = 0; j < land[i].length; j++) {
      if (land[i][j] === 0) continue;
      total += 4;
      if (i > 0 && land[i - 1][j] === 1) total -= 2;
      if (j > 0 && land[i][j - 1] === 1) total -= 2;
    }
  }
  return total;
}

const rows = data[0];
const cols = data[1];
const land = [];
for (let i = 0; i < rows; i++) land.push(data.slice(2 + i * cols, 2 + (i + 1) * cols));
console.log(fenceLength(land));
