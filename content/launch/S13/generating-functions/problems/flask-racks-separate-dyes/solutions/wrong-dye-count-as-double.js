const MOD = 998244353;
// a * b % MOD without BigInt: the quotient from doubles, the remainder from the low 32 bits.
function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function power(b, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) if (e % 2 === 1) r = mul(r, b);
  return r;
}

function ntt(a, back) {
  const n = a.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) [a[i], a[j]] = [a[j], a[i]];
  }
  const root = new Int32Array(Math.max(1, n / 2));
  for (let len = 2; len <= n; len *= 2) {
    const half = len / 2;
    let w = power(3, (MOD - 1) / len);
    if (back) w = power(w, MOD - 2);
    root[0] = 1;
    for (let i = 1; i < half; i++) root[i] = mul(root[i - 1], w);
    for (let s = 0; s < n; s += len)
      for (let i = 0; i < half; i++) {
        const u = a[s + i];
        const v = mul(a[s + i + half], root[i]);
        a[s + i] = u + v >= MOD ? u + v - MOD : u + v;
        a[s + i + half] = u - v < 0 ? u - v + MOD : u - v;
      }
  }
  if (back) {
    const f = power(n, MOD - 2);
    for (let i = 0; i < n; i++) a[i] = mul(a[i], f);
  }
}

function multiply(a, b, keep) {
  let n = 1;
  while (n < a.length + b.length - 1 || n < keep) n *= 2;
  const x = new Int32Array(n);
  const y = new Int32Array(n);
  x.set(a);
  y.set(b);
  ntt(x, false);
  ntt(y, false);
  for (let i = 0; i < n; i++) x[i] = mul(x[i], y[i]);
  ntt(x, true);
  return x.slice(0, keep);
}

// The numbers of allowed splits of one rack into 1, 2, ..., a groups. back[i] is 1 / i!.
function splits(sort, a, back) {
  const ways = new Int32Array(a + 1);
  const sign = new Int32Array(a + 1);
  for (let x = 0; x <= a; x++) {
    const y = (x + MOD - 1) % MOD;
    const all = sort === 1 ? mul(x, power(y, a - 1)) : (power(y, a) + (a % 2 === 0 ? y : MOD - y)) % MOD;
    ways[x] = mul(all, back[x]);
    sign[x] = x % 2 === 0 ? back[x] : MOD - back[x];
  }
  return multiply(ways, sign, a + 1).slice(1);
}

// The product over the racks l..r-1; start[i] is the number of flasks before rack i.
function product(racks, start, l, r, back) {
  if (start[r] - start[l] === r - l) return new Int32Array([1]); // only single flasks
  if (r - l === 1) return splits(racks[l][0], racks[l][1], back);
  const half = (start[l] + start[r]) / 2;
  let mid = l + 1;
  while (mid < r - 1 && start[mid] < half) mid++;
  const a = product(racks, start, l, mid, back);
  const b = product(racks, start, mid, r, back);
  if (a.length === 1) return b;
  if (b.length === 1) return a;
  return multiply(a, b, a.length + b.length - 1);
}

// k is a BigInt, racks holds pairs [sort, number of flasks]. Return the number of ways.
function countPlans(k, racks) {
  const m = racks.length;
  const start = new Int32Array(m + 1);
  for (let i = 0; i < m; i++) start[i + 1] = start[i] + racks[i][1];
  const flasks = start[m];
  const back = new Int32Array(flasks + 1);
  back[0] = 1;
  for (let i = 1; i <= flasks; i++) back[i] = mul(back[i - 1], i);
  back[flasks] = power(back[flasks], MOD - 2);
  for (let i = flasks; i > 0; i--) back[i - 1] = mul(back[i], i);
  const groups = product(racks, start, 0, m, back); // groups[i] belongs to i + m groups
  const rest = Number(k % BigInt(MOD));
  let dyes = 1;
  let answer = 0;
  for (let i = 0; i + 1 < m; i++) dyes = mul(dyes, (rest - i + MOD) % MOD);
  for (let i = 0; i < groups.length; i++) {
    dyes = mul(dyes, (rest - (i + m) + 1 + MOD) % MOD);
    answer = (answer + mul(groups[i], dyes)) % MOD;
  }
  return answer;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const racks = [];
for (let i = 0; i < Number(data[0]); i++) racks.push([Number(data[2 + 2 * i]), Number(data[3 + 2 * i])]);
console.log(countPlans(BigInt(Number(data[1])), racks));
