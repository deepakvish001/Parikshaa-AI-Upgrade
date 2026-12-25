const MOD = 998244353;
// a * b % MOD without BigInt: the quotient from doubles, the remainder from the low 32 bits.
function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

// The last k codes, `days` (a BigInt) days later.
function advance(rule, window, days) {
  const k = rule.length;
  const poly = new Int32Array(k);
  poly[0] = 1;
  const wide = new Float64Array(2 * k);
  for (const bit of BigInt(Math.round(Number(days))).toString(2)) {
    const shift = Number(bit);
    wide.fill(0);
    for (let i = 0; i < k; i++) {
      if (poly[i] === 0) continue;
      for (let j = 0; j < k; j++) wide[i + j + shift] += mul(poly[i], poly[j]);
    }
    for (let i = 2 * k - 1; i >= k; i--) {
      const top = wide[i] % MOD;
      if (top === 0) continue;
      for (let j = 1; j <= k; j++) wide[i - j] += mul(top, rule[j - 1]);
    }
    for (let i = 0; i < k; i++) poly[i] = wide[i] % MOD;
  }
  const codes = Array.from(window);
  for (let n = k; n < 2 * k - 1; n++) {
    let sum = 0;
    for (let j = 1; j <= k; j++) sum += mul(rule[j - 1], codes[n - j]);
    codes.push(sum % MOD);
  }
  return codes.slice(0, k).map((_, i) => {
    let sum = 0;
    for (let j = 0; j < k; j++) sum += mul(poly[j], codes[i + j]);
    return sum % MOD;
  });
}

// visits is an array of [day, value] with increasing days. The days and d are BigInt. Return the code of day d.
function vatOnDay(rule, first, visits, d) {
  const k = rule.length;
  let today = BigInt(k);
  if (d <= today) return first[Number(d) - 1];
  let window = first;
  for (const [day, value] of visits) {
    window = advance(rule, window, day - today);
    window[k - 1] = value;
    today = day;
  }
  return advance(rule, window, d - today)[k - 1];
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const [k, m] = [Number(data[0]), Number(data[1])];
const rule = data.slice(3, 3 + k).map(Number);
const first = data.slice(3 + k, 3 + 2 * k).map(Number);
const visits = [];
for (let i = 0; i < m; i++) visits.push([BigInt(data[3 + 2 * k + 2 * i]), Number(data[4 + 2 * k + 2 * i])]);
console.log(vatOnDay(rule, first, visits, BigInt(data[2])));
