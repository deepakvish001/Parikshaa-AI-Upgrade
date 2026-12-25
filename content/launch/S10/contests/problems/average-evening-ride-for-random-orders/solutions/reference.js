const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;

function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function power(base, exp) {
  let result = 1;
  while (exp > 0) {
    if (exp % 2 === 1) result = mul(result, base);
    base = mul(base, base);
    exp = Math.floor(exp / 2);
  }
  return result;
}

// Place i (2..n) is joined to parent[i] by a road of length[i]. Return the value modulo MOD.
function eveningRide(n, k, parent, length) {
  const size = new Array(n + 1).fill(1);
  for (let i = n; i >= 2; i--) size[parent[i]] += size[i];
  const share = power(n, MOD - 2);
  const depth = new Float64Array(n + 1);
  let roads = 0;
  for (let i = 2; i <= n; i++) {
    depth[i] = depth[parent[i]] + length[i];
    const needed = (1 - power(mul(n - size[i], share), k) + MOD) % MOD;
    roads = (roads + mul(length[i], needed)) % MOD;
  }
  const sorted = depth.slice(1).sort();
  let farthest = 0;
  let below = 0;
  for (let count = 1; count <= n; count++) {
    const here = power(mul(count, share), k);
    farthest = (farthest + mul(sorted[count - 1] % MOD, (here - below + MOD) % MOD)) % MOD;
    below = here;
  }
  return (2 * roads - farthest + MOD) % MOD;
}

const n = data[0];
const k = data[1];
const parent = [0, 0];
const length = [0, 0];
for (let i = 2; i <= n; i++) {
  parent.push(data[2 * i - 2]);
  length.push(data[2 * i - 1]);
}
console.log(eveningRide(n, k, parent, length));
