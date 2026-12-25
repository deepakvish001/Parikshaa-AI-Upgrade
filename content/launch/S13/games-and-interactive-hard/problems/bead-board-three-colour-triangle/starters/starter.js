const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const board = data.slice(1);
let asked = 0;

// the colour of the bead in row r, column c
function ask(r, c) {
  if (asked === 3 * board.length + 10) {
    console.log("Too many questions");
    process.exit(0);
  }
  asked++;
  return board[r - 1][c - 1];
}

// Return [r, c, t]. Call ask(r, c) at most 3n + 10 times.
function findTriangle(n) {
  // TODO: your code here
  return [0, 0, 0];
}

console.log(findTriangle(Number(data[0])).join(" "));
