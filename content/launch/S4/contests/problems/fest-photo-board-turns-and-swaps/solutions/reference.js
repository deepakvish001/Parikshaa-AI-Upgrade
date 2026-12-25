const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the rows of the board after all the changes, top to bottom.
function finalBoard(board, kind, x, y) {
  let rows = Array.from({ length: board.length }, (_, i) => i);
  let cols = Array.from({ length: board[0].length }, (_, j) => j);
  let rowsBack = false, colsBack = false, swapped = false;
  for (let k = 0; k < kind.length; k++) {
    if (kind[k] === "T") {
      [rows, cols] = [cols, rows];
      [rowsBack, colsBack] = [colsBack, !rowsBack];
      swapped = !swapped;
    } else {
      const line = kind[k] === "R" ? rows : cols;
      const back = kind[k] === "R" ? rowsBack : colsBack;
      let i = x[k] - 1;
      let j = y[k] - 1;
      if (back) {
        i = line.length - 1 - i;
        j = line.length - 1 - j;
      }
      [line[i], line[j]] = [line[j], line[i]];
    }
  }
  if (rowsBack) rows.reverse();
  if (colsBack) cols.reverse();
  return rows.map((a) => cols.map((b) => (swapped ? board[b][a] : board[a][b])).join(""));
}

const r = Number(data[0]);
const q = Number(data[2]);
const board = data.slice(3, 3 + r);
let at = 3 + r;
const kind = [];
const x = [];
const y = [];
for (let k = 0; k < q; k++) {
  kind.push(data[at]);
  if (data[at] === "T") {
    x.push(0);
    y.push(0);
    at += 1;
  } else {
    x.push(Number(data[at + 1]));
    y.push(Number(data[at + 2]));
    at += 3;
  }
}
console.log(finalBoard(board, kind, x, y).join("\n"));
