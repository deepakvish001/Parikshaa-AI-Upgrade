const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function spots(a, b, c, e) {
  b = -b;
  e = -e;
  if (a > b || c > e) return 0n;
  const width = BigInt(b - a + 1), height = BigInt(e - c + 1);
  const evenU = BigInt(Math.floor(b / 2) - Math.floor((a - 1) / 2));
  const evenV = BigInt(Math.floor(e / 2) - Math.floor((c - 1) / 2));
  return evenU * evenV + (width - evenU) * (height - evenV);
}
// Bird i stands at (x[i], y[i]) and is heard up to distance d[i]. Return the number of good spots as a BigInt.
function countSpots(n, x, y, d) {
  const side = [];
  for (let i = 0; i < n; i++) {
    const u = x[i] + y[i], v = x[i] - y[i];
    side.push([u - d[i], -(u + d[i]), v - d[i], -(v + d[i])]);
  }
  const first = [-Infinity, -Infinity, -Infinity, -Infinity], second = first.slice();
  for (const s of side) {
    for (let k = 0; k < 4; k++) {
      if (s[k] >= first[k]) {
        second[k] = first[k];
        first[k] = s[k];
      } else if (s[k] > second[k]) second[k] = s[k];
    }
  }
  const every = spots(first[0], first[1], first[2], first[3]);
  let total = every;
  for (const s of side) {
    const b = s.map((value, k) => (value === first[k] ? second[k] : first[k]));
    total += spots(b[0], b[1], b[2], b[3]) - every;
  }
  return total;
}

const n = data[0];
const x = [], y = [], d = [];
for (let i = 0; i < n; i++) {
  x.push(data[1 + 3 * i]);
  y.push(data[2 + 3 * i]);
  d.push(data[3 + 3 * i]);
}
console.log(String(countSpots(n, x, y, d)));
