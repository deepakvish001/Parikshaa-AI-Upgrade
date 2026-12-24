const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lines[i] is the list of islands of line i in sailing order. Return the fewest boardings or -1.
function fewestBoats(n, lines) {
  const stops = Array.from({ length: n + 1 }, () => []);
  lines.forEach((line, i) => line.forEach((island, p) => stops[island].push([i, p])));
  const limit = lines.map((line) => line.length);
  const boards = new Array(n + 1).fill(-1);
  boards[1] = 0;
  const order = [1];
  for (let head = 0; head < order.length; head++) {
    const x = order[head];
    for (const [i, p] of stops[x]) {
      for (let q = p + 1; q < limit[i]; q++) {
        const y = lines[i][q];
        if (boards[y] < 0) {
          boards[y] = boards[x] + 1;
          order.push(y);
        }
      }
      limit[i] = Math.min(limit[i], p);
    }
  }
  return boards[n];
}

const [n, count] = data;
const lines = [];
let at = 2;
for (let i = 0; i < count; i++) {
  const c = data[at];
  lines.push(data.slice(at + 1, at + 1 + c));
  at += c + 1;
}
console.log(fewestBoats(n, lines));
