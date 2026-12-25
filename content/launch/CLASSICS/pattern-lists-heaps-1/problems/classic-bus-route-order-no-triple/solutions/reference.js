const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return a longest string with at most a 'a', b 'b', c 'c' and no three equal letters in a row.
function longestBoard(a, b, c) {
  const left = [a, b, c];
  const board = [];
  while (true) {
    let pick = -1;
    for (let i = 0; i < 3; i++) {
      const m = board.length;
      const letter = "abc"[i];
      const blocked = m >= 2 && board[m - 1] === letter && board[m - 2] === letter;
      if (left[i] > 0 && !blocked && (pick < 0 || left[i] > left[pick])) pick = i;
    }
    if (pick < 0) break;
    board.push("abc"[pick]);
    left[pick]--;
  }
  return board.join("");
}

console.log(longestBoard(data[0], data[1], data[2]));
