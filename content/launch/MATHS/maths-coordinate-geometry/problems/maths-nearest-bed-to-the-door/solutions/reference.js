const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// beds is a list of [x, y]. Return [bed number, count].
function nearestBed(px, py, beds) {
  let best = -1n, first = 0, total = 0;
  for (let i = 0; i < beds.length; i++) {
    const dx = BigInt(beds[i][0] - px), dy = BigInt(beds[i][1] - py);
    const square = dx * dx + dy * dy;
    if (best < 0n || square < best) {
      best = square;
      first = i + 1;
      total = 1;
    } else if (square === best) {
      total++;
    }
  }
  return [first, total];
}

const [n, px, py] = data;
const beds = [];
for (let i = 0; i < n; i++) beds.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(nearestBed(px, py, beds).join(" "));
