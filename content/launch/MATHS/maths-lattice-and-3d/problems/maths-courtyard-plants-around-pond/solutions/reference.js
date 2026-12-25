const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// outer and pond are arrays of [x, y] corners in order. Return the number of plants as a BigInt.
function countPlants(outer, pond) {
  const measure = (p) => {
    let area2 = 0n;
    let border = 0;
    let [ax, ay] = p[p.length - 1];
    for (const [bx, by] of p) {
      area2 += BigInt(ax) * BigInt(by) - BigInt(bx) * BigInt(ay);
      let a = Math.abs(bx - ax);
      let b = Math.abs(by - ay);
      while (b) {
        const r = a % b;
        a = b;
        b = r;
      }
      border += a;
      ax = bx;
      ay = by;
    }
    return [area2 < 0n ? -area2 : area2, BigInt(border)];
  };
  const [big, wall] = measure(outer);
  const [small, edge] = measure(pond);
  return (big - wall - small - edge) / 2n;
}

let at = 0;
const readPolygon = () => {
  const size = data[at++];
  const corners = [];
  for (let i = 0; i < size; i++) {
    corners.push([data[at], data[at + 1]]);
    at += 2;
  }
  return corners;
};
const outer = readPolygon();
const pond = readPolygon();
console.log(String(countPlants(outer, pond)));
