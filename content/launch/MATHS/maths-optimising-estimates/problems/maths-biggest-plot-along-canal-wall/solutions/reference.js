const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p: price a metre of the long fence, q: of each short side. Return [area, x]; the area may be a BigInt.
function bestPlot(money, p, q) {
  const side = 2 * q, middle = Math.floor(money / (2 * p));
  const low = Math.max(1, middle - side - 2);
  const high = money < side ? 0 : Math.min(Math.floor((money - side) / p), middle + side + 2);
  let best = 0n, at = 0;
  for (let x = low; x <= high; x++) {
    const area = BigInt(x) * BigInt(Math.floor((money - p * x) / side));
    if (area > best) {
      best = area;
      at = x;
    }
  }
  return [best, at];
}

const out = [];
for (let i = 0; i < data[0]; i++) {
  const [area, x] = bestPlot(data[3 * i + 1], data[3 * i + 2], data[3 * i + 3]);
  out.push(area + " " + x);
}
console.log(out.join("\n"));
