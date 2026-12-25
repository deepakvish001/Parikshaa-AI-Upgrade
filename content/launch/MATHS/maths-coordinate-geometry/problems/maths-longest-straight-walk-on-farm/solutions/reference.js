const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [steps, dx, dy] of the longest straight stretch.
function longestStraight(x, y) {
  let best = [0, 0, 0];
  let run = 0;
  let lx = 0;
  let ly = 0;
  for (let i = 1; i < x.length; i++) {
    let dx = x[i] - x[i - 1];
    let dy = y[i] - y[i - 1];
    let a = Math.abs(dx);
    let b = Math.abs(dy);
    while (b) [a, b] = [b, a % b];
    dx /= a;
    dy /= a;
    run = dx === lx && dy === ly ? run + 1 : 1;
    lx = dx;
    ly = dy;
    if (run > best[0]) best = [run, dx, dy];
  }
  return best;
}

const x = [];
const y = [];
for (let i = 0; i < data[0]; i++) {
  x.push(data[1 + 2 * i]);
  y.push(data[2 + 2 * i]);
}
console.log(longestStraight(x, y).map((v) => v + 0).join(" "));
