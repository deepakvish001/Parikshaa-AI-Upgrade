const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// points[i] = [x, y, z]. Return the sum of squared areas over pairs modulo 10^9 + 7, as a Number.
function sheetTotal(points) {
  let xx = 0;
  let yy = 0;
  let zz = 0;
  let xy = 0;
  let xz = 0;
  let yz = 0;
  for (const [x, y, z] of points) {
    xx += x * x;
    yy += y * y;
    zz += z * z;
    xy += x * y;
    xz += x * z;
    yz += y * z;
  }
  const plane = (p, q, r) => BigInt(p) * BigInt(q) - BigInt(r) * BigInt(r);
  return Number((plane(xx, yy, xy) + plane(xx, zz, xz) + plane(yy, zz, yz)) % 1000000007n);
}

const points = [];
for (let i = 0; i < data[0]; i++) points.push([data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]]);
console.log(String(sheetTotal(points)));
