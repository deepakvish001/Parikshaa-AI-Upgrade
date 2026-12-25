const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the r rows as strings, or null when there is no way.
function layTiles(r, c, r1, c1, r2, c2) {
  const total = r * c;
  const one = (r1 - 1) * c + c1 - 1;
  const two = (r2 - 1) * c + c2 - 1;
  const low = Math.min(one, two);
  const high = Math.max(one, two);
  let path = [];
  if (r === 1 || c === 1) {
    for (let i = 0; i < total; i++) path.push(i);
    if (low % 2 || (high - low - 1) % 2 || (total - 1 - high) % 2) return null;
  } else {
    if (total % 2 || (r1 + c1 + r2 + c2) % 2 === 0) return null;
    const flip = r % 2 === 1;
    const a = flip ? c : r;
    const b = flip ? r : c;
    const add = (i, j) => path.push(flip ? j * c + i : i * c + j);
    for (let j = 0; j < b; j++) add(0, j);
    for (let i = 1; i < a; i++) for (let k = 1; k < b; k++) add(i, i % 2 ? b - k : k);
    for (let i = a - 1; i > 0; i--) add(i, 0);
    const cut = path.indexOf(low) + 1;
    path = path.slice(cut).concat(path.slice(0, cut));
  }
  const board = new Array(total).fill("*");
  let half = -1;
  for (const cell of path) {
    if (cell === one || cell === two) continue;
    if (half < 0) {
      half = cell;
      continue;
    }
    const d = cell - half;
    if (d === 1 && c > 1) [board[half], board[cell]] = ["R", "L"];
    else if (d === -1 && c > 1) [board[half], board[cell]] = ["L", "R"];
    else if (d > 0) [board[half], board[cell]] = ["D", "U"];
    else [board[half], board[cell]] = ["U", "D"];
    half = -1;
  }
  const out = [];
  for (let i = 0; i < r; i++) out.push(board.slice(i * c, (i + 1) * c).join(""));
  return out;
}

const out = layTiles(data[0], data[1], data[2], data[3], data[4], data[5]);
if (out === null) console.log("NO");
else console.log(["YES", ...out].join("\n"));
