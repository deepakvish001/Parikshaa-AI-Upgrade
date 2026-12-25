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

// parts[m] = number of partitions of m, from parts[m-1] + parts[m-2] - parts[m-5] - parts[m-7] + ...
function partitions(top) {
  const parts = new Int32Array(top + 1);
  parts[0] = 1;
  for (let m = 1; m <= top; m++) {
    let sum = 0;
    for (let k = 1, w = 1; w <= m; k++, w = (k * (3 * k - 1)) / 2) {
      const two = parts[m - w] + (w + k <= m ? parts[m - w - k] : 0);
      sum += k % 2 === 1 ? two : -two;
    }
    parts[m] = ((sum % MOD) + MOD) % MOD;
  }
  return parts;
}

// Sum of parts[i] * parts[j] over a * i + b * j = rest.
function pairs(parts, rest, a, b, step) {
  let i = 0;
  let sum = 0;
  while (a * i <= rest && (rest - a * i) % b !== 0) i++;
  for (; a * i <= rest; i += step) sum += mul(parts[i], parts[(rest - a * i) / b]);
  return sum % MOD;
}

const common = (x, y) => (y === 0 ? x : common(y, x % y));

// questions is an array of [n, a, b]. Return the array of answers.
function countCollections(questions) {
  const parts = partitions(Math.max(...questions.map(([n, a, b]) => Math.floor(n / Math.min(a, b)))));
  return questions.map(([n, a, b]) => {
    const g = common(a, b);
    const both = (a / g) * b;
    let total = 0;
    for (let k = 0; n % g === 0 && ((k * (3 * k - 1)) / 2) * both <= n; k++) {
      const w = (k * (3 * k - 1)) / 2;
      let two = pairs(parts, n - w * both, a, b, b / g);
      if (k > 0 && (w + k) * both <= n) two += pairs(parts, n - (w + k) * both, a, b, b / g);
      total += k % 2 === 0 ? two : -two;
    }
    return ((total % MOD) + MOD) % MOD;
  });
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const questions = [];
for (let i = 0; i < data[0]; i++) questions.push(data.slice(1 + 3 * i, 4 + 3 * i));
console.log(countCollections(questions).join("\n"));
