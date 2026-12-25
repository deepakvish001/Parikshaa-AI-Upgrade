const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A-B is the channel, (x[i], y[i]) the walk. Return the number of side changes.
function countCrossings(ax, ay, bx, by, x, y) {
  const dx = BigInt(bx - ax), dy = BigInt(by - ay);
  let total = 0, last = 0;
  for (let i = 0; i < x.length; i++) {
    const c = dx * BigInt(y[i] - ay) - dy * BigInt(x[i] - ax);
    const side = c > 0n ? 1 : c < 0n ? -1 : 0;
    if (side !== 0) {
      if (last * side < 0) total++;
      last = side;
    }
  }
  return total;
}

const [ax, ay, bx, by, n] = data;
const x = [], y = [];
for (let i = 0; i < n; i++) {
  x.push(data[5 + 2 * i]);
  y.push(data[6 + 2 * i]);
}
console.log(countCrossings(ax, ay, bx, by, x, y));
