const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Move every ring lane of the grid and return it.
function turnLanes(yard, k) {
  const r = yard.length, c = yard[0].length;
  for (let t = 0; t < Math.floor(Math.min(r, c) / 2); t++) {
    const bot = r - 1 - t, right = c - 1 - t;
    const cells = [];
    for (let j = t; j < right; j++) cells.push([t, j]);
    for (let i = t; i < bot; i++) cells.push([i, right]);
    for (let j = right; j > t; j--) cells.push([bot, j]);
    for (let i = bot; i > t; i--) cells.push([i, t]);
    const len = cells.length;
    let s = k % len;
    if (t % 2 === 1) s = (len - s) % len;
    const values = cells.map(([i, j]) => yard[i][j]);
    for (let p = 0; p < len; p++) {
      const [i, j] = cells[(p + s) % len];
      yard[i][j] = values[p];
    }
  }
  return yard;
}

const [r, c, k] = data;
const yard = [];
for (let i = 0; i < r; i++) yard.push(data.slice(3 + i * c, 3 + (i + 1) * c));
console.log(turnLanes(yard, k).map((row) => row.join(" ")).join("\n"));
