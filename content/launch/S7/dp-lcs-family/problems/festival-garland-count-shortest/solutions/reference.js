const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// returns [shortest length, number of different shortest garlands mod 1e9+7]
function countGarlands(a, b) {
  const mod = 1000000007;
  const m = b.length;
  const len = new Int32Array(m + 1);
  const ways = new Int32Array(m + 1).fill(1);
  for (let j = 0; j <= m; j++) len[j] = j;
  for (let i = 1; i <= a.length; i++) {
    let dl = len[0];
    let dw = ways[0];
    len[0] = i;
    for (let j = 1; j <= m; j++) {
      const ul = len[j];
      const uw = ways[j];
      if (a[i - 1] === b[j - 1]) {
        len[j] = dl + 1;
        ways[j] = dw;
      } else if (ul < len[j - 1]) {
        len[j] = ul + 1;
      } else if (len[j - 1] < ul) {
        len[j] = len[j - 1] + 1;
        ways[j] = ways[j - 1];
      } else {
        len[j] = ul + 1;
        ways[j] = (uw + ways[j - 1]) % mod;
      }
      dl = ul;
      dw = uw;
    }
  }
  return [len[m], ways[m]];
}

console.log(countGarlands(data[0], data[1]).join(" "));
