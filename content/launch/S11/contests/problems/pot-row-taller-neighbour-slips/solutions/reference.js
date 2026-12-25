const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countRows(n, slips) {
  const mod = 998244353;
  let ways = [0, 1, 2].map(() => new Array(n + 2).fill(0));
  ways[0][0] = 1;
  for (let i = 0; i < n; i++) {
    const want = slips[i];
    const nw = [0, 1, 2].map(() => new Array(n + 2).fill(0));
    for (let j = 0; j <= i; j++) {
      const x = ways[0][j], y = ways[1][j], z = ways[2][j];
      if (want === -1 || want === 2) {
        nw[0][j + 1] += x * (j + 1);
        nw[1][j + 1] += y * j;
        if (j) nw[2][j + 1] += z * (j - 1);
      }
      if (want === -1 || want === 1) {
        if (j) {
          nw[0][j] += x * (2 * j);
          nw[1][j] += y * (2 * j - 1);
          nw[2][j] += z * (2 * j - 2);
        }
        nw[1][j + 1] += 2 * x;
        nw[2][j + 1] += y;
      }
      if (want === -1 || want === 0) {
        if (j >= 2) {
          nw[0][j - 1] += x * (j - 1);
          nw[1][j - 1] += y * (j - 1);
          nw[2][j - 1] += z * (j - 1);
        }
        if (j) {
          nw[1][j] += 2 * x;
          nw[2][j] += y;
        } else {
          nw[2][1] += x;
        }
      }
    }
    for (const line of nw)
      for (let j = 0; j < line.length; j++) line[j] %= mod;
    ways = nw;  // viz: pot
  }
  return ways[2][1];
}

console.log(countRows(data[0], data.slice(1)));
