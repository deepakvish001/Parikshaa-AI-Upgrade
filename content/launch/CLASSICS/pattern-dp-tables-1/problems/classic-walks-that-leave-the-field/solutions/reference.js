const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// r and c are numbered from 1. Return the number of walks modulo 1000000007.
function countEscapes(rows, cols, moves, r, c) {
  const mod = 1000000007;
  const dx = [-1, 1, 0, 0];
  const dy = [0, 0, -1, 1];
  let ways = new Float64Array(rows * cols);
  let fresh = new Float64Array(rows * cols);
  ways[(r - 1) * cols + (c - 1)] = 1;
  let total = 0;
  for (let step = 0; step < moves; step++) {
    fresh.fill(0);
    for (let x = 0; x < rows; x++) {
      for (let y = 0; y < cols; y++) {
        const here = ways[x * cols + y];
        if (here === 0) continue;
        for (let d = 0; d < 4; d++) {
          const a = x + dx[d];
          const b = y + dy[d];
          if (a >= 0 && a < rows && b >= 0 && b < cols) {
            fresh[a * cols + b] = (fresh[a * cols + b] + here) % mod;
          } else {
            total = (total + here) % mod;
          }
        }
      }
    }
    [ways, fresh] = [fresh, ways];
  }
  return total;
}

console.log(countEscapes(data[0], data[1], data[2], data[3], data[4]));
