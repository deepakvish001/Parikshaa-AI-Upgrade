const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;
const mul = (a, b) => ((a * (b >>> 16)) % MOD * 65536 + a * (b & 65535)) % MOD;

function inverse(x) {
  let a = x % MOD;
  let b = MOD;
  let u = 1;
  let v = 0;
  while (b) {
    const q = Math.floor(a / b);
    [a, b] = [b, a - q * b];
    [u, v] = [v, u - q * v];
  }
  return ((u % MOD) + MOD) % MOD;
}

// Return the expected number of minutes modulo 998244353.
function deliveryTime(length, start, p, houses) {
  const ratio = mul(100 - p, inverse(p));
  const drift = mul(100, inverse(2 * p - 100 + MOD));
  const power = new Int32Array(length + 1);
  power[0] = 1;
  for (let d = 1; d <= length; d++) power[d] = mul(power[d - 1], ratio);
  const point = [...new Set([...houses, start])].sort((x, y) => x - y);
  const k = point.length;
  const apart = (i, j) => (point[j] - point[i] + length) % length;
  let left = new Array(k).fill(0);
  let right = new Array(k).fill(0);
  for (let size = k - 1; size >= 1; size--) {
    const newLeft = new Array(k);
    const newRight = new Array(k);
    for (let i = 0; i < k; i++) {
      const prev = (i + k - 1) % k;
      const j = (i + size - 1) % k;
      const span = apart(i, j);
      const before = apart(prev, i);
      const after = apart(j, (j + 1) % k);
      const whole = before + span + after;
      const inv = inverse(1 - power[whole] + MOD);
      const goLeft = left[prev];
      const goRight = right[i];
      const value = (a) => {
        const front = mul((1 - power[a] + MOD) % MOD, inv);
        const time = mul((mul(whole, front) - a + MOD) % MOD, drift);
        return (time + goLeft + mul(front, (goRight - goLeft + MOD) % MOD)) % MOD;
      };
      newLeft[i] = value(before);
      newRight[i] = value(before + span);
    }
    left = newLeft;
    right = newRight;
  }
  return left[point.indexOf(start)];
}

console.log(String(deliveryTime(data[0], data[1], data[2], data.slice(4, 4 + data[3]))));
