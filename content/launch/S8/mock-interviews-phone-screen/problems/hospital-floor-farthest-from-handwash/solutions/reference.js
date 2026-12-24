const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// grid has r strings. Return [row, column, steps], rows and columns from 1.
function farthestSpot(r, c, grid) {
  const wide = c + 2;
  const flat = "#".repeat(wide) + grid.map((row) => "#" + row + "#").join("") + "#".repeat(wide);
  const dist = new Int32Array(flat.length).fill(-1);
  const queue = [];
  for (let p = 0; p < flat.length; p++) {
    if (flat[p] === "H") {
      dist[p] = 0;
      queue.push(p);
    }
  }
  for (let head = 0; head < queue.length; head++) {
    const p = queue[head];
    for (const q of [p - 1, p + 1, p - wide, p + wide]) {
      if (flat[q] !== "#" && dist[q] < 0) {
        dist[q] = dist[p] + 1;
        queue.push(q);
      }
    }
  }
  let worst = -1;
  let answer = [0, 0, 0];
  for (let p = 0; p < flat.length; p++) {
    if (flat[p] !== ".") continue;
    const value = dist[p] >= 0 ? dist[p] : flat.length;
    if (value > worst) {
      worst = value;
      answer = [Math.floor(p / wide), p % wide, dist[p]];
    }
  }
  return answer;
}

const r = Number(data[0]);
const c = Number(data[1]);
console.log(farthestSpot(r, c, data.slice(2)).join(" "));
