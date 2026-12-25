const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// wall[i] is row i. Return [tiles, row, column], rows and columns from 1.
function biggestPlus(wall) {
  const r = wall.length, c = wall[0].length;
  const size = Array.from({ length: r }, () => new Int32Array(c));
  for (let i = 0; i < r; i++) {
    let run = 0;
    for (let j = 0; j < c; j++) {
      run = wall[i][j] === "." ? run + 1 : 0;
      size[i][j] = run;
    }
    run = 0;
    for (let j = c - 1; j >= 0; j--) {
      run = wall[i][j] === "." ? run + 1 : 0;
      size[i][j] = Math.min(size[i][j], run);
    }
  }
  for (let j = 0; j < c; j++) {
    let run = 0;
    for (let i = 0; i < r; i++) {
      run = wall[i][j] === "." ? run + 1 : 0;
      size[i][j] = Math.min(size[i][j], run);
    }
    run = 0;
    for (let i = r - 1; i >= 0; i--) {
      run = wall[i][j] === "." ? run + 1 : 0;
      size[i][j] = Math.min(size[i][j], run);
    }
  }
  let best = 0, row = 0, col = 0;
  for (let i = 0; i < r; i++)
    for (let j = 0; j < c; j++)
      if (size[i][j] > best) {
        best = size[i][j];
        row = i + 1;
        col = j + 1;
      }
  return [best ? 4 * best - 3 : 0, row, col];
}

console.log(biggestPlus(data.slice(2)).join(" "));
