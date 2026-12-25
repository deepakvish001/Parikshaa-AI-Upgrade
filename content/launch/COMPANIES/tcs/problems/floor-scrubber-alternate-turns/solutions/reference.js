const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// floor holds r strings. Return [cleaned, row, column], numbered from 1.
function scrub(floor) {
  const grid = floor.map((line) => line.split(""));
  const r = grid.length;
  const c = grid[0].length;
  const dy = [0, 1, 0, -1];
  const dx = [1, 0, -1, 0];
  let row = 0, col = 0, face = 0, side = 1, cleaned = 1;
  grid[0][0] = "o";
  while (true) {
    let turn = -1, way = 0, y = 0, x = 0;
    for (const t of [0, side, 4 - side]) {
      way = (face + t) % 4;
      y = row + dy[way];
      x = col + dx[way];
      if (y >= 0 && y < r && x >= 0 && x < c && grid[y][x] === ".") {
        turn = t;
        break;
      }
    }
    if (turn < 0) break;
    if (turn) side = 4 - turn;
    row = y;
    col = x;
    face = way;
    cleaned++;
    grid[row][col] = "o";
  }
  return [cleaned, row + 1, col + 1];
}

const r = Number(data[0]);
console.log(scrub(data.slice(2, 2 + r)).join(" "));
