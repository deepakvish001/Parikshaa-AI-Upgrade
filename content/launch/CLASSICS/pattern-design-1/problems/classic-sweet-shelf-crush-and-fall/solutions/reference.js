const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// board holds R strings, top row first. Return the final rows the same way.
function crush(board) {
  const height = board.length;
  const width = board[0].length;
  const grid = board.map((row) => row.split(""));
  while (true) {
    const gone = new Uint8Array(height * width);
    let found = false;
    for (let i = 0; i < height; i++) {
      for (let start = 0, j = 1; j <= width; j++) {
        if (j < width && grid[i][j] === grid[i][start]) continue;
        if (j - start >= 3 && grid[i][start] !== ".") {
          found = true;
          for (let t = start; t < j; t++) gone[i * width + t] = 1;
        }
        start = j;
      }
    }
    for (let j = 0; j < width; j++) {
      for (let start = 0, i = 1; i <= height; i++) {
        if (i < height && grid[i][j] === grid[start][j]) continue;
        if (i - start >= 3 && grid[start][j] !== ".") {
          found = true;
          for (let t = start; t < i; t++) gone[t * width + j] = 1;
        }
        start = i;
      }
    }
    if (!found) return grid.map((row) => row.join(""));
    for (let j = 0; j < width; j++) {
      let write = height - 1;
      for (let i = height - 1; i >= 0; i--) {
        if (!gone[i * width + j] && grid[i][j] !== ".") grid[write--][j] = grid[i][j];
      }
      while (write >= 0) grid[write--][j] = ".";
    }
  }
}

const height = Number(data[0]);
console.log(crush(data.slice(2, 2 + height)).join("\n"));
