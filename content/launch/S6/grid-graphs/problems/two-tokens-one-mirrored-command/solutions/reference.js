const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// rows holds n strings of . # A B. Return the fewest commands, or -1.
function meetMoves(rows) {
  const n = rows.length, m = rows[0].length, size = n * m;
  const cells = rows.join("");
  const step = [[-1, 0], [1, 0], [0, -1], [0, 1]].map(([dr, dc]) => {
    const table = [];
    for (let v = 0; v < size; v++) {
      const a = Math.floor(v / m) + dr, b = (v % m) + dc;
      table.push(a >= 0 && a < n && b >= 0 && b < m && cells[a * m + b] !== "#" ? a * m + b : v);
    }
    return table;
  });
  const other = [0, 1, 3, 2];
  const dist = new Int32Array(size * size).fill(-1);
  const queue = [cells.indexOf("A") * size + cells.indexOf("B")];
  dist[queue[0]] = 0;
  for (let head = 0; head < queue.length; head++) {
    const state = queue[head];
    const a = Math.floor(state / size), b = state % size;
    for (let d = 0; d < 4; d++) {
      const x = step[d][a], y = step[other[d]][b];
      if (x === y) return dist[state] + 1;
      const nxt = x * size + y;
      if (dist[nxt] < 0) {
        dist[nxt] = dist[state] + 1;
        queue.push(nxt);
      }
    }
  }
  return -1;
}

const n = Number(data[0]);
console.log(meetMoves(data.slice(2, 2 + n)));
