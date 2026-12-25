const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007n;

// n and k are BigInt values.
function pairsOfLists(n, k) {
  // the sums over all rows: f*f, f*last[c], last[c]*last[c], last[c]*last[e] with c != e
  let move = [
    [4n * k, -4n, 1n, 0n],
    [2n * k, 2n * k - 3n, 0n, -1n],
    [k, 0n, k - 1n, 0n],
    [0n, 2n * (k - 1n), 0n, k - 2n],
  ];
  const dot = (row, pick) => {
    let total = 0n;
    for (let i = 0; i < 4; i++) total += row[i] * pick(i);
    return ((total % MOD) + MOD) % MOD;
  };
  let sums = [1n, 0n, 0n, 0n];
  while (n > 0n) {
    if (n & 1n) sums = move.map((row) => dot(row, (i) => sums[i]));
    const old = move;
    move = old.map((row) => [0, 1, 2, 3].map((c) => dot(row, (i) => old[i][c])));
    n >>= 1n;
  }
  return sums[0];
}

console.log(pairsOfLists(BigInt(Number(data[0])), BigInt(data[1])).toString());
