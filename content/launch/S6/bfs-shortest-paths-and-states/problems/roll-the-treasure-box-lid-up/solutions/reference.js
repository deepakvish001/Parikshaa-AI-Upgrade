const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// floor holds the rows. Return the fewest rolls to stand on T with the lid up, or -1.
function fewestRolls(floor) {
  const r = floor.length;
  const c = floor[0].length;
  const grid = floor.join("");
  const steps = [[-1, 0], [0, 1], [1, 0], [0, -1]];
  const d = new Int32Array(5 * r * c).fill(-1);
  const start = 5 * grid.indexOf("S");
  d[start] = 0;
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {
    const state = queue[head];
    const cell = Math.floor(state / 5);
    const lid = state % 5;
    if (lid === 0 && grid[cell] === "T") return d[state];
    for (let k = 0; k < 4; k++) {
      const x = Math.floor(cell / c) + steps[k][0];
      const y = (cell % c) + steps[k][1];
      if (lid === k + 1 || x < 0 || x >= r || y < 0 || y >= c || grid[x * c + y] === "#") continue;
      const turned = lid === 0 ? k + 1 : lid === ((k + 2) % 4) + 1 ? 0 : lid;
      const next = 5 * (x * c + y) + turned;
      if (d[next] < 0) {
        d[next] = d[state] + 1;
        queue.push(next);
      }
    }
  }
  return -1;
}

const rows = Number(data[0]);
console.log(fewestRolls(data.slice(2, 2 + rows)));
