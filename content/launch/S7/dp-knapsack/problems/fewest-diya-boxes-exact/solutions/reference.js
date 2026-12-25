const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestBoxes(n, x, size) {
  const fewest = new Array(x + 1).fill(Infinity);
  fewest[0] = 0;
  for (const s of size) {
    for (let c = s; c <= x; c++) fewest[c] = Math.min(fewest[c], fewest[c - s] + 1);
  }
  return fewest[x] < Infinity ? fewest[x] : -1;
}

console.log(fewestBoxes(data[0], data[1], data.slice(2)));
