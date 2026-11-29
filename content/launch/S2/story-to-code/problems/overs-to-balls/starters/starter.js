const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the total number of balls in all spells. Spell i is overs[i] overs and balls[i] balls.
function totalBalls(overs, balls) {
  // TODO: your code here
  return 0;
}

// Return total balls in cricket notation, for example 62 balls -> "10.2".
function asOvers(total) {
  // TODO: your code here
  return "0.0";
}

const k = Number(data[0]);
const overs = new Array(k), balls = new Array(k);
for (let i = 0; i < k; i++) {
  overs[i] = Number(data[1 + 2 * i]);
  balls[i] = Number(data[2 + 2 * i]);
}
process.stdout.write(asOvers(totalBalls(overs, balls)) + "\n");
