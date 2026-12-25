const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// poles are (x[i], y[i]). Return [total, best pole, its count].
function rightCorners(n, x, y) {
  let total = 0, pole = 1, best = 0;
  for (let i = 0; i < n; i++) {
    const seen = new Map();
    for (let j = 0; j < n; j++) {
      if (j === i) continue;
      let dx = x[j] - x[i], dy = y[j] - y[i];
      let a = Math.abs(dx), b = Math.abs(dy);
      while (b !== 0) {
        const t = a % b;
        a = b;
        b = t;
      }
      dx /= a;
      dy /= a;
      let turns = 0;
      while (!(dx > 0 && dy >= 0)) {
        const t = dx;
        dx = dy;
        dy = -t;
        turns ^= 1;
      }
      const key = dx + "," + dy;
      let pair = seen.get(key);
      if (pair === undefined) {
        pair = [0, 0];
        seen.set(key, pair);
      }
      pair[turns]++;
    }
    let here = 0;
    for (const pair of seen.values()) here += pair[0] * pair[1];
    total += here;
    if (here > best) {
      best = here;
      pole = i + 1;
    }
  }
  return [total, pole, best];
}

const n = data[0];
const x = [], y = [];
for (let i = 0; i < n; i++) {
  x.push(data[1 + 2 * i]);
  y.push(data[2 + 2 * i]);
}
console.log(rightCorners(n, x, y).join(" "));
