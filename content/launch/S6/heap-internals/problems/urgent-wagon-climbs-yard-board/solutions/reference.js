const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// board[0] is slot 1. Add x to the board and return its slot number.
function addWagon(board, x) {
  board.push(x);
  let i = board.length - 1;
  while (i > 0 && board[(i - 1) >> 1] > board[i]) {
    const above = (i - 1) >> 1;
    [board[i], board[above]] = [board[above], board[i]];
    i = above;
  }
  return i + 1;
}

const board = data.slice(2);
console.log(addWagon(board, data[1]));
console.log(board.join(" "));
