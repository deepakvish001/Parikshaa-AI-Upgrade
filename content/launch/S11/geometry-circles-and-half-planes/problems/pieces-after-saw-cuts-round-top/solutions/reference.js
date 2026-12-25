const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function gcdOf(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

// cuts[i] is [x1, y1, x2, y2]. Return the number of pieces.
function countPieces(R, cuts) {
  const known = new Set();
  const done = [];
  let pieces = 1;
  const limit = R * R;
  for (const [x1, y1, x2, y2] of cuts) {
    let a = y2 - y1, b = x1 - x2;
    let c = a * x1 + b * y1;
    let g = gcdOf(gcdOf(a, b), c);
    if (a < 0 || (a === 0 && b < 0)) g = -g;
    a /= g;
    b /= g;
    c /= g;
    a += 0;
    b += 0;
    c += 0;
    const key = a + " " + b + " " + c;
    if (c * c >= limit * (a * a + b * b) || known.has(key)) continue;
    const seen = new Set();
    for (const [d, e, f] of done) {
      const det = a * e - d * b;
      if (det === 0) continue;
      const px = c * e - f * b, py = a * f - d * c;
      if (px * px + py * py < limit * det * det) seen.add(b !== 0 ? px / det : py / det);
    }
    pieces += 1 + seen.size;
    known.add(key);
    done.push([a, b, c]);
  }
  return pieces;
}

const cuts = [];
for (let i = 0; i < data[0]; i++) cuts.push(data.slice(2 + 4 * i, 6 + 4 * i));
console.log(String(countPieces(data[1], cuts)));
