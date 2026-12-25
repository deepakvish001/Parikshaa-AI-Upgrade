const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// grid: the market rows, speed: the speeds of A, B, C. Return [minutes, row, column] or [-1].
function meetSpot(grid, speed) {
  const rows = grid.length;
  const cols = grid[0].length;
  const flat = grid.join("");
  const total = rows * cols;
  const dist = [];
  for (let k = 0; k < 3; k++) {
    const d = new Int32Array(total).fill(-1);
    const start = flat.indexOf("ABC"[k]);
    d[start] = 0;
    const queue = [start];
    for (let h = 0; h < queue.length; h++) {
      const x = queue[h];
      const r = Math.floor(x / cols);
      const c = x % cols;
      for (const y of [r > 0 ? x - cols : -1, r < rows - 1 ? x + cols : -1, c > 0 ? x - 1 : -1, c < cols - 1 ? x + 1 : -1]) {
        if (y >= 0 && d[y] < 0 && flat[y] !== "#" && (speed[k] === 1 || flat[y] !== "-")) {
          d[y] = d[x] + 1;
          queue.push(y);
        }
      }
    }
    dist.push(d);
  }
  let bt = -1;
  let bs = 0;
  let bi = 0;
  for (let i = 0; i < total; i++) {
    let minutes = 0;
    let sum = 0;
    let all = true;
    for (let k = 0; k < 3; k++) {
      if (dist[k][i] < 0) all = false;
      else {
        minutes = Math.max(minutes, Math.ceil(dist[k][i] / speed[k]));
        sum += dist[k][i];
      }
    }
    if (all && (bt < 0 || minutes < bt || (minutes === bt && sum < bs))) {
      bt = minutes;
      bs = sum;
      bi = i;
    }
  }
  if (bt < 0) return [-1];
  return [bt, Math.floor(bi / cols) + 1, (bi % cols) + 1];
}

const speed = data.slice(2, 5).map(Number);
console.log(meetSpot(data.slice(5), speed).join(" "));
