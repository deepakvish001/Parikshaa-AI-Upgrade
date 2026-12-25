const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function findStations(board, names) {
  const n = board.length;
  const named = new Int32Array(n + 1);
  named[n] = n;
  for (let i = n - 1; i >= 0; i--) named[i] = board[i] === "" ? named[i + 1] : i;
  return names.map((name) => {
    let low = 0;
    let high = n - 1;
    while (low <= high) {
      const mid = (low + high) >> 1;
      const line = named[mid];
      if (line > high) high = mid - 1;
      else if (board[line] === name) return line;
      else if (board[line] < name) low = line + 1;
      else high = mid - 1;
    }
    return -1;
  });
}

const n = Number(data[0]);
const q = Number(data[1]);
const board = data.slice(2, 2 + n).map((w) => (w === "-" ? "" : w));
console.log(findStations(board, data.slice(2 + n, 2 + n + q)).join(" "));
