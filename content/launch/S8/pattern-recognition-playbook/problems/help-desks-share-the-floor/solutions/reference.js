const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function busiestDesk(grid) {
  const wide = grid[0].length + 2;
  const border = "#".repeat(wide);
  const cells = border + grid.map((row) => "#" + row + "#").join("") + border;
  const owner = new Int32Array(cells.length);
  const queue = [];
  for (let i = 0; i < cells.length; i++)
    if (cells[i] === "D") {
      queue.push(i);
      owner[i] = queue.length;
    }
  const desks = queue.length;
  for (let head = 0; head < queue.length; head++) {
    const at = queue[head], number = owner[at];
    for (const nxt of [at - wide, at - 1, at + 1, at + wide])
      if (owner[nxt] === 0 && cells[nxt] === ".") {
        owner[nxt] = number;
        queue.push(nxt);
      }
  }
  const total = new Array(desks + 1).fill(0);
  for (const at of queue) total[owner[at]]++;
  let best = 1;
  for (let k = 2; k <= desks; k++) if (total[k] > total[best]) best = k;
  return [best, total[best]];
}

const r = Number(data[0]);
console.log(busiestDesk(data.slice(2, 2 + r)).join(" "));
