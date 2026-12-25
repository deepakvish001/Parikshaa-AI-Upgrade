const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// nim product of two numbers below 256
function product(a, b, half = 4) {
  if (a < 2 || b < 2) return a * b;
  const mask = (1 << half) - 1;
  const high = product(a >> half, b >> half, half >> 1);
  const low = product(a & mask, b & mask, half >> 1);
  const cross = product((a >> half) ^ (a & mask), (b >> half) ^ (b & mask), half >> 1);
  return ((cross ^ low) << half) ^ low ^ product(high, 1 << (half - 1), half >> 1);
}

// a to the power 254
function inverse(a) {
  let result = 1;
  for (let i = 0; i < 7; i++) {
    a = product(a, a);
    result = product(result, a);
  }
  return result;
}

// board[r][c] is "#" (black) or "." (white). Return the number of winning first moves.
function winningMoves(h, w, board) {
  let total = 0;
  for (let r = 1; r <= h; r++)
    for (let c = 1; c <= w; c++) if (board[r - 1][c - 1] === "#") total ^= product(r & -r, c & -c);
  if (total === 0) return 0;
  const gray = [], back = [], partner = [0];
  for (let x = 0; x < 256; x++) {
    gray.push(x ^ (x >> 1));
    back[gray[x]] = x;
  }
  for (let d = 1; d < 256; d++) partner.push(product(total, inverse(d)));
  let moves = 0;
  for (let r = 1; r <= h; r++) {
    const needed = [];
    for (let s = 0; s < r; s++) needed.push(partner[gray[r] ^ gray[s]]);
    for (let c = 1; c <= w; c++) {
      if (board[r - 1][c - 1] !== "#") continue;
      for (const v of needed) if (back[gray[c] ^ v] < c) moves++;
    }
  }
  return moves;
}

console.log(winningMoves(Number(data[0]), Number(data[1]), data.slice(2)));
