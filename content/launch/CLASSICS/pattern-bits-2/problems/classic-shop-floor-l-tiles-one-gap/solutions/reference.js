const [k, r, c] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the floor as 2^k rows; r and c start at 1.
function paveFloor(k, r, c) {
  const side = 1 << k;
  const board = Array.from({ length: side }, () => new Array(side).fill(0));
  let number = 0;
  const fill = (top, left, size, holeRow, holeCol) => {
    if (size === 1) return;
    const mine = ++number;
    const half = size / 2;
    for (let down = 0; down < 2; down++) {
      for (let across = 0; across < 2; across++) {
        const qTop = top + down * half;
        const qLeft = left + across * half;
        if (holeRow >= qTop && holeRow < qTop + half && holeCol >= qLeft && holeCol < qLeft + half) {
          fill(qTop, qLeft, half, holeRow, holeCol);
        } else {
          const row = top + half - 1 + down;
          const col = left + half - 1 + across;
          board[row][col] = mine;
          fill(qTop, qLeft, half, row, col);
        }
      }
    }
  };
  fill(0, 0, side, r - 1, c - 1);
  return board;
}

console.log(paveFloor(k, r, c).map((row) => row.join(" ")).join("\n"));
