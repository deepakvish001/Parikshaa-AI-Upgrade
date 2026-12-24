const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function biggestSquare(cloth) {
  const m = cloth[0].length;
  const side = new Int32Array(m + 1);
  let best = 0;
  for (const row of cloth) {
    let corner = 0;
    for (let c = 1; c <= m; c++) {
      const above = side[c];
      if (row[c - 1] === ".") {
        side[c] = 1 + Math.min(above, side[c - 1], corner);
        best = Math.max(best, side[c]);
      } else {
        side[c] = 0;
      }
      corner = above;
    }
  }
  return best;
}

console.log(biggestSquare(data.slice(2)));
