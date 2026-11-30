const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One over is 6 balls, so the spell o.b is 6 * o + b balls.
function totalBalls(overs, balls) {
  let total = 0;
  for (let i = 0; i < overs.length; i++) total += 6 * overs[i] + balls[i];
  return total;
}

// Back to cricket notation: full overs, a dot, then the balls left over (0..5).
function asOvers(total) {
  return `${Math.floor(total / 6)}.${total % 6}`;
}

const k = Number(data[0]);
const overs = new Array(k), balls = new Array(k);
for (let i = 0; i < k; i++) {
  overs[i] = Number(data[1 + 2 * i]);
  balls[i] = Number(data[2 + 2 * i]);
}
process.stdout.write(asOvers(totalBalls(overs, balls)) + "\n");
