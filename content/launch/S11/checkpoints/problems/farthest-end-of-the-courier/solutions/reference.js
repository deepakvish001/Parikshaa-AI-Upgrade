const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// letters[i] is an array of moves [dx, dy]. Return the largest x*x + y*y over one move from each letter, as a BigInt.
function farthestSquare(letters) {
  const turn = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const half = (points) => {
    const chain = [];
    for (const p of points) {
      while (chain.length > 1 && turn(chain[chain.length - 2], chain[chain.length - 1], p) <= 0) chain.pop();
      chain.push(p);
    }
    chain.pop();
    return chain;
  };
  let px = 0;
  let py = 0;
  const edges = [];
  for (const moves of letters) {
    const points = [...moves].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    px += points[0][0];
    py += points[0][1];
    const last = points[points.length - 1];
    if (last[0] === points[0][0] && last[1] === points[0][1]) continue;
    const hull = half(points).concat(half([...points].reverse()));
    for (let i = 0; i < hull.length; i++) {
      const next = hull[(i + 1) % hull.length];
      edges.push([next[0] - hull[i][0], next[1] - hull[i][1]]);
    }
  }
  const later = (e) => (e[0] < 0 || (e[0] === 0 && e[1] < 0) ? 1 : 0);
  edges.sort((a, b) => later(a) - later(b) || a[1] * b[0] - a[0] * b[1]);
  const square = () => BigInt(px) * BigInt(px) + BigInt(py) * BigInt(py);
  let best = square();
  for (const [dx, dy] of edges) {
    px += dx;
    py += dy;
    const here = square();
    if (here > best) best = here;
  }
  return best;
}

let at = 1;
const letters = [];
for (let i = 0; i < data[0]; i++) {
  const c = data[at++];
  const moves = [];
  for (let j = 0; j < c; j++, at += 2) moves.push([data[at], data[at + 1]]);
  letters.push(moves);
}
console.log(String(farthestSquare(letters)));
