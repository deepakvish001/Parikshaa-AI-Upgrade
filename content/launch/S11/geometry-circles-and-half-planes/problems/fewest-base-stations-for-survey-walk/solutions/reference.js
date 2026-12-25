const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Is the smallest circle around pegs[from..to) at most R?
function fits(pegs, from, to, R) {
  const s = pegs.slice(from, to);
  for (let i = s.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = s[i];
    s[i] = s[j];
    s[j] = t;
  }
  let ax = s[0][0], ay = s[0][1], d = 1, ux = 0, uy = 0;
  const inside = (p) => {
    const qx = p[0] - ax, qy = p[1] - ay;
    return d * (qx * qx + qy * qy) <= 2 * (qx * ux + qy * uy);
  };
  for (let i = 1; i < s.length; i++) {
    if (inside(s[i])) continue;
    ax = s[i][0]; ay = s[i][1]; d = 1; ux = 0; uy = 0;
    for (let j = 0; j < i; j++) {
      if (inside(s[j])) continue;
      const bx = s[j][0] - ax, by = s[j][1] - ay, b2 = bx * bx + by * by;
      d = 2; ux = bx; uy = by;
      for (let k = 0; k < j; k++) {
        if (inside(s[k])) continue;
        const cx = s[k][0] - ax, cy = s[k][1] - ay, c2 = cx * cx + cy * cy;
        d = 2 * (bx * cy - by * cx);
        ux = cy * b2 - by * c2;
        uy = bx * c2 - cx * b2;
        if (d < 0) { d = -d; ux = -ux; uy = -uy; }
      }
    }
    // These two squares can pass 2^53, so compare them as BigInt.
    const u = BigInt(ux), v = BigInt(uy), r = BigInt(R) * BigInt(d);
    if (u * u + v * v > r * r) return false;
  }
  return true;
}

// pegs[i] = [x, y] in order, R is the range. Return the number of stations.
function fewestStations(R, pegs) {
  const n = pegs.length;
  let start = 0;
  let stations = 0;
  while (start < n) {
    let end = start + 1;
    let step = 1;
    while (end + step <= n && fits(pegs, start, end + step, R)) {
      end += step;
      step *= 2;
    }
    for (step = Math.floor(step / 2); step > 0; step = Math.floor(step / 2)) {
      if (end + step <= n && fits(pegs, start, end + step, R)) end += step;
    }
    stations++;
    start = end;
  }
  return stations;
}

const [n, R] = data;
const pegs = [];
for (let i = 0; i < n; i++) pegs.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(fewestStations(R, pegs));
