const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the number of wheelchairs on floor i. Return the number of winning first moves.
function winningMoves(n, k, a) {
  const odd = (i) => Math.floor(i / k) % 2 === 1;
  let x = 0;
  for (let i = 0; i < n; i++)
    if (odd(i)) x ^= a[i];
  if (x === 0) return 0;
  let moves = 0;
  for (let i = k; i < n; i++) {
    if (odd(i)) {
      if ((a[i] ^ x) < a[i]) moves++;
    } else {
      const t = (a[i - k] ^ x) - a[i - k];
      if (t >= 1 && t <= a[i]) moves++;
    }
  }
  return moves;
}

console.log(winningMoves(data[0], data[1], data.slice(2)));
