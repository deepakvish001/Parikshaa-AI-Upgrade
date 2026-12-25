const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

const mulMod = (a, b) => {
  let r = (Math.imul(a, b) - Math.imul(Math.floor((a * b) / MOD), MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
};
const add = (a, b) => (a + b) % MOD;
const times = (x, y) => [
  add(mulMod(x[0], y[0]), mulMod(x[1], y[2])), add(mulMod(x[0], y[1]), mulMod(x[1], y[3])),
  add(mulMod(x[2], y[0]), mulMod(x[3], y[2])), add(mulMod(x[2], y[1]), mulMod(x[3], y[3])),
];
const power = (base, e) => {
  let result = [1, 0, 0, 1];
  for (; e > 0n; e >>= 1n) {
    if (e & 1n) result = times(base, result);
    base = times(base, base);
  }
  return result;
};
const monthOf = (x) => [0, x % MOD, 1, 1];

// n is a BigInt; the other arguments are numbers.
function plantsAfter(n, k, d, y, g, c) {
  const m = BigInt(c.length);
  let year = [1, 0, 0, 1];
  for (const x of c) year = times(monthOf(x), year);
  const block = times(monthOf(d), power(year, BigInt(k)));
  const length = BigInt(k) * m + 1n;
  const rest = n % length;
  let all = power(block, n / length);
  all = times(power(year, rest / m), all);
  for (let i = 0; i < Number(rest % m); i++) all = times(monthOf(c[i]), all);
  return add(mulMod(add(all[0], all[2]), y % MOD), mulMod(add(all[1], all[3]), g % MOD));
}

const [k, d, y, g] = data.slice(2, 6).map(Number);
console.log(plantsAfter(BigInt(data[1]), k, d, y, g, data.slice(6).map(Number)));
