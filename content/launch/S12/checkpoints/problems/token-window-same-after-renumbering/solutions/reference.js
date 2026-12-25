const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the m-th lucky token for k, or -1.
function mthToken(k, m) {
  if (k % 9 !== 0) return -1;
  const add = [];
  for (let i = 0; i < 17; i++) {
    add.push(k % 10);
    k = Math.floor(k / 10);
  }
  const need = add.reduce((s, v) => s + v, 0) / 9;
  const CAP = 2e12;
  const ways = [[new Array(19).fill(0), new Array(19).fill(0)]];
  ways[0][0][0] = 1;
  for (let i = 0; i < 17; i++) {
    const row = [new Array(19).fill(0), new Array(19).fill(0)];
    for (let inward = 0; inward < 2; inward++) {
      const high = add[i] + inward;
      for (let out = 0; out < 2; out++) {
        const choices = out ? high : 10 - high;
        for (let c = 0; c + out < 19; c++) row[out][c + out] = Math.min(CAP, row[out][c + out] + ways[i][inward][c] * choices);
      }
    }
    ways.push(row);
  }
  let want = [need, -1];
  let x = 0;
  for (let i = 16; i >= 0; i--) {
    const below = [-1, -1];
    let d;
    for (d = 0; d < 10; d++) {
      let found = 0;
      for (let inward = 0; inward < 2; inward++) {
        const out = d + add[i] + inward >= 10 ? 1 : 0;
        below[inward] = want[out] >= out ? want[out] - out : -1;
        if (below[inward] >= 0) found += ways[i][inward][below[inward]];
      }
      if (m <= found) break;
      m -= found;
    }
    x = x * 10 + d;
    want = below;
  }
  return x;
}

for (let i = 0; i < data[0]; i++) {
  const x = mthToken(data[1 + 2 * i], data[2 + 2 * i]);
  console.log(String(x));
}
