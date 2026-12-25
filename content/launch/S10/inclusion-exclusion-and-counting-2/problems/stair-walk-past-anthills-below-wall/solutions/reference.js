const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}
function countWalks(n, m, hills) {
  const top = n + m;
  const fact = new Int32Array(top + 1).fill(1);
  const inverse = new Int32Array(top + 1).fill(1);
  for (let i = 1; i <= top; i++) fact[i] = mul(fact[i - 1], i);
  let result = 1;
  let base = fact[top];
  for (let e = MOD - 2; e > 0; e = Math.floor(e / 2), base = mul(base, base))
    if (e % 2 === 1) result = mul(result, base);
  inverse[top] = result;
  for (let i = top; i > 0; i--) inverse[i - 1] = mul(inverse[i], i);
  const good = (ax, ay, bx, by) => {
    const east = bx - ax;
    const north = by - ay;
    const steps = east + north;
    let ways = mul(mul(fact[steps], inverse[east]), inverse[north]);
    const low = by - ax - 1;
    if (low >= 0) ways -= mul(mul(fact[steps], inverse[low]), inverse[steps - low]);
    return (ways + MOD) % MOD;
  };
  const points = hills.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  points.push([n, m]);
  const first = [];
  for (let i = 0; i < points.length; i++) {
    const [x, y] = points[i];
    let value = good(0, 0, x, y);
    for (let j = 0; j < i; j++) {
      if (points[j][1] <= y) value = (value - mul(first[j], good(points[j][0], points[j][1], x, y)) + MOD) % MOD;
    }
    first.push(value);
  }
  return first[points.length - 1];
}

const [n, m, k] = data;
const hills = [];
for (let i = 0; i < k; i++) hills.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(countWalks(n, m, hills));
