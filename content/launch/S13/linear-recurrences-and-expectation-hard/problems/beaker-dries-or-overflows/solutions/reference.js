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

// x^n modulo x^order = sum tail[e] * x^e; n is a BigInt
function powerOfX(n, tail) {
  const order = tail.length;
  let r = new Array(order).fill(0);
  r[0] = 1;
  for (const bit of n.toString(2)) {
    const square = new Array(2 * order).fill(0);
    const shift = bit === "1" ? 1 : 0;
    for (let i = 0; i < order; i++)
      for (let j = 0; j < order; j++) square[i + j + shift] = (square[i + j + shift] + mul(r[i], r[j])) % MOD;
    for (let e = 2 * order - 1; e >= order; e--)
      for (let j = 0; j < order; j++) square[e - order + j] = (square[e - order + j] + mul(square[e], tail[j])) % MOD;
    r = square.slice(0, order);
  }
  return r;
}

// N and starts are BigInt, w holds numbers. w[0] is the weight of losing one drop. Return the answers.
function expectedMinutes(N, w, starts) {
  const k = w.length - 1;
  const order = k + 2;
  const inv = power(w[0], MOD - 2);
  const total = mul(w.reduce((a, b) => a + b, 0) % MOD, inv);
  // f(y) = value at N - y drops:  f(y+1) = total * f(y) - sum w[j]/w[0] * f(y-j) - total
  const plain = [1, (MOD - total) % MOD, ...w.slice(1).map((x) => mul(x, inv)), 0];
  const tail = new Array(order);
  for (let i = 1; i <= order; i++) tail[order - i] = (plain[i - 1] - plain[i] + MOD) % MOD;
  // f(y) = first * c + second, where c is the value at N - 1 drops
  const far = (y) => {
    const r = powerOfX(y + BigInt(k - 1), tail);
    const second = mul(r[k + 1], total);
    return [(r[k] + second) % MOD, (MOD - second) % MOD];
  };
  const [a, b] = far(N);
  const c = mul((MOD - b) % MOD, power(a, MOD - 2));
  return starts.map((s) => {
    const [first, second] = far(N - s);
    return (mul(first, c) + second) % MOD;
  });
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const [k, q] = [Number(data[1]), Number(data[2])];
const w = data.slice(3, k + 4).map(Number);
const starts = data.slice(k + 4, k + 4 + q).map(BigInt);
console.log(expectedMinutes(BigInt(data[0]), w, starts).join("\n"));
