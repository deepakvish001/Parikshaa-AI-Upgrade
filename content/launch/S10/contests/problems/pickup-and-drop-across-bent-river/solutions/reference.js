const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// river[i] = [x, y] from west to east; orders[i] = [px, py, dx, dy].
function droneOrders(river, orders) {
  function side(px, py) {
    let lo = 0;
    let hi = river.length - 2;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (river[mid][0] <= px) lo = mid;
      else hi = mid - 1;
    }
    const [ax, ay] = river[lo];
    const [bx, by] = river[lo + 1];
    return Math.sign((bx - ax) * (py - ay) - (by - ay) * (px - ax));
  }
  let total = 0;
  for (const [px, py, qx, qy] of orders) {
    if (side(px, py) * side(qx, qy) < 0) total++;
  }
  return total;
}

let at = 0;
const k = data[at++];
const river = [];
for (let i = 0; i < k; i++, at += 2) river.push([data[at], data[at + 1]]);
const n = data[at++];
const orders = [];
for (let i = 0; i < n; i++, at += 4) orders.push(data.slice(at, at + 4));
console.log(droneOrders(river, orders));
