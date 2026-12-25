const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function firstMove(n, moves) {
  const wins = new Int32Array(n + 1);
  const one = new Int32Array(n + 1);
  for (let x = 1; x <= n; x++) {
    for (const m of moves) {
      if (m > x) break;
      const y = x - m;
      if (wins[y] === 0 || (wins[y] === 1 && one[y] === m)) {
        if (wins[x] === 0) one[x] = m;
        if (++wins[x] === 2) break;
      }
    }
  }
  return one[n];
}

console.log(firstMove(data[0], data.slice(2)));
