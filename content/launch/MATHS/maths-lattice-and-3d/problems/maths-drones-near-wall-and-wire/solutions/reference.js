const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function firstAbove(sorted, value) {
  let low = 0, high = sorted.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (sorted[mid] <= value) low = mid + 1;
    else high = mid;
  }
  return low;
}

// drones[i] = [x, y, z]; a query is [kind, d, r] (d is 0 for kind 2). Return one count per query.
function countNear(drones, normal, wire, queries) {
  const [a, b, c] = normal;
  const [px, py, pz, ux, uy, uz] = wire;
  const walls = new Float64Array(drones.length);
  const ropes = new Float64Array(drones.length);
  drones.forEach(([x, y, z], m) => {
    walls[m] = a * x + b * y + c * z;
    const i = x - px, j = y - py, k = z - pz;
    const s = j * uz - k * uy, t = k * ux - i * uz, w = i * uy - j * ux;
    ropes[m] = s * s + t * t + w * w;
  });
  walls.sort();
  ropes.sort();
  const sizeWall = a * a + b * b + c * c;
  const sizeWire = ux * ux + uy * uy + uz * uz;
  return queries.map(([kind, d, r]) => {
    if (kind === 2) return firstAbove(ropes, r * r * sizeWire);
    const limit = r * r * sizeWall;
    let reach = Math.floor(Math.sqrt(limit));
    while (reach * reach > limit) reach--;
    while ((reach + 1) * (reach + 1) <= limit) reach++;
    return firstAbove(walls, d + reach) - firstAbove(walls, d - reach - 1);
  });
}

let at = 0;
const n = data[at++], q = data[at++];
const take = (k) => data.slice(at, (at += k));
const normal = take(3);
const wire = take(6);
const drones = [];
for (let i = 0; i < n; i++) drones.push(take(3));
const queries = [];
for (let i = 0; i < q; i++) {
  const kind = data[at++];
  const d = kind === 1 ? data[at++] : 0;
  queries.push([kind, d, data[at++]]);
}
console.log(countNear(drones, normal, wire, queries).join("\n"));
