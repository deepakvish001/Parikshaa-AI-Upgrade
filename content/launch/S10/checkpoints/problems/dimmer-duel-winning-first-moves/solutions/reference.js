const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// a holds BigInt levels. Return the number of winning first moves.
function winningMoves(a) {
  const grundy = (x) => {
    while (x & 1n) x >>= 1n;
    return x >> 1n;
  };
  const values = a.map(grundy);
  let total = 0n;
  for (const v of values) total ^= v;
  let wins = 0;
  for (let i = 0; i < a.length; i++) {
    let step = 2n * (values[i] ^ total) + 1n;
    const low = a[i] - a[i] / 2n + 1n;
    while (step < low) step <<= 1n;
    if (step <= a[i]) wins++;
  }
  return wins;
}

console.log(String(winningMoves(data.slice(1).map((x) => BigInt(x)))));
