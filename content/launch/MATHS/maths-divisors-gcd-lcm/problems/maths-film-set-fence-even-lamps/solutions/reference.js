const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// points[i] = [x, y], the corners in order. Return the number of lamps.
function evenLamps(points) {
  let total = 0;
  const n = points.length;
  for (let i = 0; i < n; i++) {
    const [x, y] = points[i];
    const dx = points[(i + 1) % n][0] - x;
    const dy = points[(i + 1) % n][1] - y;
    let g = Math.abs(dx), rest = Math.abs(dy);
    while (rest) [g, rest] = [rest, g % rest];
    const evenStart = (x + y) % 2 === 0;
    if ((dx / g + dy / g) % 2 === 0) {
      total += evenStart ? g : 0;
    } else {
      total += evenStart ? Math.ceil(g / 2) : Math.floor(g / 2);
    }
  }
  return total;
}

const points = [];
for (let i = 0; i < data[0]; i++) points.push([data[1 + 2 * i], data[2 + 2 * i]]);
console.log(evenLamps(points));
