const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a has the n balances. Return the number of moves as a BigInt, or -1n.
function countMoves(n, a) {
  let total = 0;
  for (const x of a) total += x;
  if (total <= 0) return a.every((x) => x === 0) ? 0n : -1n;
  const prefix = [];
  let running = 0;
  for (const x of a) {
    running += x;
    prefix.push(running);
  }
  const rem = (p) => ((p % total) + total) % total;
  const q = prefix.map((p) => (p - rem(p)) / total).sort((x, y) => x - y);
  let moves = 0n;
  let before = 0n;
  for (let k = 0; k < n; k++) {
    const value = BigInt(q[k]);
    moves += value * BigInt(k) - before;
    before += value;
  }
  const values = [...prefix].sort((x, y) => x - y);
  const rs = prefix.map(rem).sort((x, y) => x - y);
  const rankOf = (sorted, v) => {
    let low = 0;
    let high = sorted.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (sorted[mid] < v) low = mid + 1;
      else high = mid;
    }
    return low + 1;
  };
  let tree = new Int32Array(n + 1);
  let pairs = 0;
  const count = (rank, sign) => {
    for (let i = rank - 1; i > 0; i &= i - 1) pairs += sign * tree[i];
    for (let i = rank; i <= n; i += i & -i) tree[i]++;
  };
  for (const p of values) count(rankOf(rs, rem(p)), 1);
  tree = new Int32Array(n + 1);
  for (const p of prefix) count(rankOf(values, p), -1);
  return moves + BigInt(pairs);
}

console.log(String(countMoves(data[0], data.slice(1, 1 + data[0]))));
