const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [k, difference of twice the areas]. Areas need BigInt.
function fairBund(x, y) {
  const n = x.length;
  const wedge = [0n];
  let total = 0n;
  for (let i = 1; i + 1 < n; i++) {
    let w =
      BigInt(x[i] - x[0]) * BigInt(y[i + 1] - y[0]) - BigInt(y[i] - y[0]) * BigInt(x[i + 1] - x[0]);
    if (w < 0n) w = -w;
    wedge.push(w);
    total += w;
  }
  let part = 0n;
  let best = -1n;
  let bestK = 0;
  for (let k = 3; k < n; k++) {
    part += wedge[k - 2];
    let gap = total - 2n * part;
    if (gap < 0n) gap = -gap;
    if (best < 0n || gap < best) {
      best = gap;
      bestK = k;
    }
  }
  return [bestK, best];
}

const x = [];
const y = [];
for (let i = 0; i < data[0]; i++) {
  x.push(data[1 + 2 * i]);
  y.push(data[2 + 2 * i]);
}
console.log(fairBund(x, y).join(" "));
