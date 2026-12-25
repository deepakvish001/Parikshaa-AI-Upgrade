const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// board is an array of strings. Return the board after the tap, as an array of strings.
function openCell(board, r, c) {
  const rows = board.length;
  const cols = board[0].length;
  const grid = board.map((line) => line.split(""));
  if (grid[r][c] === "*") {
    grid[r][c] = "X";
    return grid.map((line) => line.join(""));
  }
  const listed = new Uint8Array(rows * cols);
  const todo = new Int32Array(rows * cols);
  let top = 0;
  listed[r * cols + c] = 1;
  todo[top++] = r * cols + c;
  while (top > 0) {
    const cell = todo[--top];
    const i = Math.floor(cell / cols);
    const j = cell % cols;
    let crackers = 0;
    for (let a = i - 1; a <= i + 1; a++) {
      for (let b = j - 1; b <= j + 1; b++) {
        if (a >= 0 && a < rows && b >= 0 && b < cols && grid[a][b] === "*") crackers++;
      }
    }
    grid[i][j] = String(crackers);
    if (crackers !== 0) continue;
    for (let a = i - 1; a <= i + 1; a++) {
      for (let b = j - 1; b <= j + 1; b++) {
        if (a >= 0 && a < rows && b >= 0 && b < cols && !listed[a * cols + b]) {
          listed[a * cols + b] = 1;
          todo[top++] = a * cols + b;
        }
      }
    }
  }
  return grid.map((line) => line.join(""));
}

const rows = Number(data[0]);
const r = Number(data[2 + rows]);
const c = Number(data[3 + rows]);
console.log(openCell(data.slice(2, 2 + rows), r, c).join("\n"));
