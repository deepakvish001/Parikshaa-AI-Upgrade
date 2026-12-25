const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// quilt[i] is row i as a string. Return the number of plain square pieces.
function countSquares(quilt) {
  const m = quilt[0].length;
  let total = 0;
  let above = new Int32Array(m);
  let side = new Int32Array(m);
  for (let i = 0; i < quilt.length; i++) {
    for (let j = 0; j < m; j++) {
      const colour = quilt[i][j];
      side[j] = 1;
      if (i > 0 && j > 0 && quilt[i][j - 1] === colour && quilt[i - 1][j] === colour && quilt[i - 1][j - 1] === colour) {
        side[j] = 1 + Math.min(side[j - 1], above[j], above[j - 1]);
      }
      total += side[j];
    }
    [above, side] = [side, above];
  }
  return total;
}

const n = Number(data[0]);
console.log(String(countSquares(data.slice(2, 2 + n))));
