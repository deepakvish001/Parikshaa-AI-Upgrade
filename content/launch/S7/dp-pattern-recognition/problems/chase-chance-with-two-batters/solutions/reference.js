const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function winChance(balls, runs, a, b) {
  let later = [new Float64Array(runs + 1), new Float64Array(runs + 1)];
  let now = [new Float64Array(runs + 1), new Float64Array(runs + 1)];
  later[0][0] = later[1][0] = now[0][0] = now[1][0] = 1;
  for (let ball = balls - 1; ball >= 0; ball--) {
    const over = ball % 6 === 5 ? 1 : 0;
    for (let need = 1; need <= runs; need++) {
      for (let who = 0; who < 2; who++) {
        const p = who === 0 ? a : b;
        const stay = who ^ over;
        now[who][need] = (p[0] * later[stay][need] + p[1] * later[stay ^ 1][need - 1] + p[2] * later[stay][Math.max(need - 2, 0)] + p[3] * later[stay][Math.max(need - 4, 0)]) / 100;
      }
    }
    [later, now] = [now, later];
  }
  return later[0][runs];
}

console.log(winChance(data[0], data[1], data.slice(2, 7), data.slice(7, 12)).toFixed(9));
