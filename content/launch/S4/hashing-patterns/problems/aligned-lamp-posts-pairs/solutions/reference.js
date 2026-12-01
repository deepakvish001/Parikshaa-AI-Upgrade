const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// Count then add: post j pairs with every earlier post on its x line and on its y line.
// An earlier post at the very same spot was added twice, and is not a pair: take it out twice.
// The answer stays below 2 * 10^10, exact in a JavaScript number.
const cx = new Map(), cy = new Map(), cxy = new Map();
let pairs = 0;
for (let j = 0; j < n; j++) {
  const xs = data[1 + 2 * j], ys = data[2 + 2 * j];
  const spot = xs + "," + ys;
  const same = cxy.get(spot) || 0;
  pairs += (cx.get(xs) || 0) + (cy.get(ys) || 0) - 2 * same;
  cx.set(xs, (cx.get(xs) || 0) + 1);
  cy.set(ys, (cy.get(ys) || 0) + 1);
  cxy.set(spot, same + 1);
}
process.stdout.write(pairs + "\n");
