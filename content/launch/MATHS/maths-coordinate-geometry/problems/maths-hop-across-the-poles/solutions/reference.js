const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// poles is a list of [a, b]. Return the final [x, y] (BigInt values).
function finalSpot(x, y, k, poles) {
  let u = x, v = y;
  for (const [a, b] of poles) {
    u = 2 * a - u;
    v = 2 * b - v;
  }
  if (poles.length % 2 === 0) {
    return [BigInt(x) + BigInt(k) * BigInt(u - x), BigInt(y) + BigInt(k) * BigInt(v - y)];
  }
  return k % 2 === 1 ? [u, v] : [x, y];
}

const [n, k, x, y] = data;
const poles = [];
for (let i = 0; i < n; i++) poles.push([data[4 + 2 * i], data[5 + 2 * i]]);
console.log(finalSpot(x, y, k, poles).map(String).join(" "));
