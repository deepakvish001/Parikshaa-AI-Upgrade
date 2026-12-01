const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The record board is a stack: the top is the newest entry.
const board = [];

// Remove every entry on top that is not longer than h, write h on top,
// and return how many entries were removed.
function addJump(h) {
  let removed = 0;
  while (board.length > 0 && board[board.length - 1] <= h) {
    board.pop();
    removed++;
  }
  board.push(h);
  return removed;
}

const n = Number(data[0]);
let total = 0;
let most = 0;
for (let i = 0; i < n; i++) {
  const r = addJump(Number(data[1 + i]));
  total += r;
  most = Math.max(most, r);
}
process.stdout.write(total + " " + most + " " + board.length + "\n");
