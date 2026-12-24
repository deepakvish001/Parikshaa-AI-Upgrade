const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countTickets(a, b, k) {
  const ways = [];
  for (let len = 0; len < 19; len++) {
    ways.push([]);
    for (let last = 0; last < 10; last++) ways[len].push(new Array(20).fill(0n));
  }
  for (let last = 0; last < 10; last++) ways[0][last][0] = 1n;
  for (let len = 1; len < 19; len++)
    for (let last = 0; last < 10; last++)
      for (let need = 0; need < 19; need++)
        for (let d = 0; d < 10; d++) {
          const rest = need - (d > last ? 1 : 0);
          if (rest >= 0) ways[len][last][need] += ways[len - 1][d][rest];
        }
  const upto = (x) => {
    if (x === 0n) return 0n;
    const s = x.toString();
    const n = s.length;
    let total = 0n;
    for (let len = 1; len < n; len++)
      for (let first = 1; first < 10; first++) total += ways[len - 1][first][k];
    let used = 0;
    let prev = 10;
    for (let i = 0; i < n; i++) {
      const cur = Number(s[i]);
      for (let d = i === 0 ? 1 : 0; d < cur; d++) {
        const need = k - used - (d > prev ? 1 : 0);
        if (need >= 0) total += ways[n - 1 - i][d][need];
      }
      used += cur > prev ? 1 : 0;
      prev = cur;
    }
    return total + (used === k ? 1n : 0n);
  };
  return upto(b) - upto(a - 1n);
}

console.log(countTickets(BigInt(data[0]), BigInt(data[1]), Number(data[2])).toString());
