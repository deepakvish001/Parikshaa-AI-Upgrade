const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const triangle = (s) => (s < 0n ? 0n : ((s + 1n) * (s + 2n)) / 2n);
const atMost = (s, w, h) => triangle(s) - triangle(s - w) - triangle(s - h) + triangle(s - w - h);

// x, y and p are BigInt, e is a number. Return a BigInt.
function countPlots(x, y, p, e) {
  const M = 1000000007n;
  const table = () => Array.from({ length: 8 }, () => new Array(e + 1).fill(0n));
  let now = table();
  now[3][0] = 1n; // index = carry * 4 + fx * 2 + fy
  while (x > 0n || y > 0n) {
    const a = x % p;
    const b = y % p;
    x /= p;
    y /= p;
    const rows = [[0n, a], [a, 1n], [a + 1n, p - 1n - a]];
    const columns = [[0n, b], [b, 1n], [b + 1n, p - 1n - b]];
    const following = table();
    for (let state = 0; state < 8; state++) {
      if (now[state].every((v) => v === 0n)) continue;
      const carry = BigInt(state >> 2);
      const fx = (state >> 1) & 1;
      const fy = state & 1;
      const moves = new Array(8).fill(0n);
      rows.forEach(([x0, w], i) => {
        columns.forEach(([y0, h], j) => {
          if (w === 0n || h === 0n) return;
          const stay = atMost(p - 1n - carry - x0 - y0, w, h);
          const nx = i === 1 ? fx : i === 0 ? 1 : 0;
          const ny = j === 1 ? fy : j === 0 ? 1 : 0;
          const low = nx * 2 + ny;
          moves[low] = (moves[low] + stay) % M;
          moves[4 + low] = (moves[4 + low] + w * h - stay) % M;
        });
      });
      for (let key = 0; key < 8; key++) {
        if (moves[key] === 0n) continue;
        const out = key >> 2;
        for (let k = 0; k + out <= e; k++) following[key][k + out] = (following[key][k + out] + now[state][k] * moves[key]) % M;
      }
    }
    now = following;
  }
  return (now[3][e] + now[7][e]) % M;
}

for (let i = 0; i < Number(data[0]); i++) {
  const [x, y, p, e] = data.slice(1 + 4 * i, 5 + 4 * i);
  console.log(countPlots(BigInt(x), BigInt(y), BigInt(p), Number(e)).toString());
}
