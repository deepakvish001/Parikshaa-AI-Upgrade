const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// floor holds r strings of 0 and 1. Return [lampsOn, row, column].
function spotWalk(r, c, floor, sr, sc, way, t) {
  const lamp = floor.map((line) => [...line].map(Number));
  let row = sr - 1;
  let col = sc - 1;
  let down = way[0] === "S" ? 1 : -1;
  let right = way[1] === "E" ? 1 : -1;
  for (let move = 0; move < t; move++) {
    if (row + down < 0 || row + down >= r) down = -down;
    if (col + right < 0 || col + right >= c) right = -right;
    row += down;
    col += right;
    lamp[row][col] = 1 - lamp[row][col];
  }
  let on = 0;
  for (const line of lamp) for (const x of line) on += x;
  return [on, row + 1, col + 1];
}

const [r, c, t, sr, sc] = data.slice(0, 5).map(Number);
console.log(spotWalk(r, c, data.slice(6, 6 + r), sr, sc, data[5], t).join(" "));
