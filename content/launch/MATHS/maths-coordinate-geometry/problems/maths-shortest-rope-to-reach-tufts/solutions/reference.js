const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [r, reached]. Squared distances need BigInt.
function shortestRope(px, py, x, y, k) {
  const far = new BigInt64Array(x.length);
  for (let i = 0; i < x.length; i++) {
    const a = BigInt(x[i] - px);
    const b = BigInt(y[i] - py);
    far[i] = a * a + b * b;
  }
  far.sort();
  const want = far[k - 1];
  let r = BigInt(Math.floor(Math.sqrt(Number(want))));
  while (r > 0n && r * r >= want) r--;
  while (r * r < want) r++;
  let reached = k;
  while (reached < far.length && far[reached] <= r * r) reached++;
  return [r, reached];
}

const [n, k, px, py] = data;
const x = [];
const y = [];
for (let i = 0; i < n; i++) {
  x.push(data[4 + 2 * i]);
  y.push(data[5 + 2 * i]);
}
console.log(shortestRope(px, py, x, y, k).join(" "));
