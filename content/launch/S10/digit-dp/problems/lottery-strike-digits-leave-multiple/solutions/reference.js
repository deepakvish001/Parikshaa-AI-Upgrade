const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Count tickets 1..n from which a positive multiple of k can be kept. n is a BigInt.
function countLucky(n, k) {
  const full = (1 << k) - 1;
  const ids = new Int32Array(1 << k).fill(-1);
  ids[0] = 0;
  const masks = [0];
  const moves = [];
  for (let i = 0; i < masks.length; i++) {
    const mask = masks[i];
    let tens = 0;
    for (let r = 0; r < k; r++) if ((mask >> r) & 1) tens |= 1 << ((10 * r) % k);
    const row = [];
    for (let d = 0; d < 10; d++) {
      const shift = d % k;
      let grown = mask | (((tens << shift) | (tens >> (k - shift))) & full);
      if (d) grown |= 1 << shift;
      if (grown & 1) {
        row.push(-1);
        continue;
      }
      if (ids[grown] < 0) {
        ids[grown] = masks.length;
        masks.push(grown);
      }
      row.push(ids[grown]);
    }
    moves.push(row);
  }
  let loose = new BigInt64Array(masks.length);
  let tight = 0;
  for (const ch of String(n)) {
    const after = new BigInt64Array(masks.length);
    for (let s = 0; s < masks.length; s++)
      if (loose[s]) for (const to of moves[s]) if (to >= 0) after[to] += loose[s];
    if (tight >= 0) {
      for (let d = 0; d < Number(ch); d++) if (moves[tight][d] >= 0) after[moves[tight][d]] += 1n;
      tight = moves[tight][Number(ch)];
    }
    loose = after;
  }
  let losers = tight >= 0 ? 1n : 0n;
  for (const ways of loose) losers += ways;
  return n + 1n - losers;
}

console.log(String(countLucky(BigInt(data[0]), Number(data[1]))));
