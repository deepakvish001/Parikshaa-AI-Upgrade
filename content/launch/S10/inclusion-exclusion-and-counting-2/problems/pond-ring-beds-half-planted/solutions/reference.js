const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function power(base, e) {
  let result = 1;
  for (; e > 0; e = Math.floor(e / 2), base = mul(base, base)) if (e % 2 === 1) result = mul(result, base);
  return result;
}

function countPlantings(n, k, beds) {
  const other = k - 1;
  if (beds.length === 0) return (power(other, n) + (n % 2 === 0 ? other : MOD - other)) % MOD;
  const spots = beds.slice().sort((a, b) => a[0] - b[0]);
  const share = power(k, MOD - 2);
  let total = 1;
  for (let i = 0; i < spots.length; i++) {
    const [p, c] = spots[i];
    const [q, d] = spots[(i + 1) % spots.length];
    const gap = (q - p - 1 + n) % n;
    const sign = (gap + 1) % 2 === 0 ? 1 : -1;
    const extra = c === d ? sign * other : -sign;
    const ways = mul((power(other, gap + 1) + extra + MOD) % MOD, share);
    total = mul(total, ways);
  }
  return total;
}

const [n, k, m] = data;
const beds = [];
for (let i = 0; i < m; i++) beds.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(countPlantings(n, k, beds));
