const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return n strings of length n, or [] when exactly k chiefs is impossible.
function chiefKeepers(n, k) {
  if (k === 2 || (k === 4 && n === 4)) return [];
  let start = ["0"], core = k;
  if (k === 4) {
    start = ["01001", "00010", "11000", "10100", "01110"];
    core = 5;
  } else if (k % 2 === 0) {
    start = ["000011", "100101", "110000", "101000", "011100", "001110"];
  }
  const board = Array.from({ length: n }, () => new Array(n).fill("0"));
  let size = start.length;
  for (let i = 0; i < size; i++)
    for (let j = 0; j < size; j++) board[i][j] = start[i][j];
  for (; size < core; size += 2) {
    const a = size, b = size + 1;
    board[a][b] = "1";
    for (let i = 0; i < size; i++) board[i][a] = board[b][i] = "1";
  }
  for (let j = size; j < n; j++)
    for (let i = 0; i < j; i++) board[i][j] = "1";
  return board.map((row) => row.join(""));
}

const out = [];
for (let c = 0; c < data[0]; c++) {
  const board = chiefKeepers(data[1 + 2 * c], data[2 + 2 * c]);
  if (board.length === 0) out.push("NO");
  else out.push("YES", ...board);
}
console.log(out.join("\n"));
