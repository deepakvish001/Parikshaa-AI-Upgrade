const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the length of the longest subsequence that a, b and c all share.
function commonRoutine(a, b, c) {
  const p = b.length;
  const q = c.length;
  const now = Array.from({ length: p + 1 }, () => new Int32Array(q + 1));
  for (const x of a) {
    const old = now.map((row) => row.slice());
    for (let j = 0; j < p; j++) {
      for (let k = 0; k < q; k++) {
        if (x === b[j] && x === c[k]) now[j + 1][k + 1] = old[j][k] + 1;
        else now[j + 1][k + 1] = Math.max(old[j + 1][k + 1], now[j][k + 1], now[j + 1][k]);
      }
    }
  }
  return now[p][q];
}

console.log(commonRoutine(data[0], data[1], data[2]));
