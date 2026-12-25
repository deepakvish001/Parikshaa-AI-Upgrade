const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest bars that can be left after welding.
function fewestBars(grade) {
  const n = grade.length;
  const can = [];
  for (let i = 0; i < n; i++) can.push(new Int32Array(n));
  for (let l = n - 1; l >= 0; l--) {
    can[l][l] = 1 << grade[l];
    for (let r = l + 1; r < n; r++) {
      let got = 0;
      for (let m = l; m < r; m++) {
        const a = can[l][m];
        const b = can[m + 1][r];
        got |= ((a & b) | (a & (b << 1)) | ((a << 1) & b)) << 1;
      }
      can[l][r] = got;
    }
  }
  const best = new Int32Array(n + 1);
  for (let l = n - 1; l >= 0; l--) {
    best[l] = n;
    for (let r = l; r < n; r++)
      if (can[l][r] && 1 + best[r + 1] < best[l]) best[l] = 1 + best[r + 1];
  }
  return best[0];
}

console.log(fewestBars(data.slice(1, 1 + data[0])));
