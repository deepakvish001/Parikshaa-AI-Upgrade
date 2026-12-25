const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// l, r, k are BigInt, c is a number. Return the count as a BigInt.
function safeTickets(l, r, k, c) {
  function upto(top) {
    if (top < 0n) return 0n;
    const columns = Math.max(top.toString().length, k.toString().length);
    let ways = new Array(2 * c + 2).fill(0n);
    ways[1] = 1n;
    let a = top, b = k;
    for (let i = 0; i < columns; i++) {
      const next = new Array(2 * c + 2).fill(0n);
      const x = Number(a % 10n), y = Number(b % 10n);
      for (let state = 0; state < 2 * c + 2; state++) {
        if (ways[state] === 0n) continue;
        const run = state >> 1, low = state & 1;
        for (let d = 0; d < 10; d++) {
          const longer = d + y + (run > 0 ? 1 : 0) >= 10 ? run + 1 : 0;
          if (longer > c) continue;
          const fits = d < x || (d === x && low === 1) ? 1 : 0;
          next[longer * 2 + fits] += ways[state];
        }
      }
      ways = next;
      a /= 10n;
      b /= 10n;
    }
    let total = 0n;
    for (let run = 0; run <= c; run++) total += ways[run * 2 + 1];
    return total;
  }
  return upto(r) - upto(l - 1n);
}

console.log(String(safeTickets(BigInt(data[0]), BigInt(data[1]), BigInt(data[2]), Number(data[3]))));
