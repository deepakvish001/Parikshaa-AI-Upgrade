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

function predict(rule, g, n) {
  let sum = 0;
  for (let j = 0; j < rule.length; j++) sum += mul(rule[j], g[n - 1 - j]);
  return sum % MOD;
}

// Berlekamp-Massey on the first `size` readings; null if it needs more than k weights.
function shortestRule(g, size, k) {
  let rule = [];
  let old = [];
  let oldAt = 0;
  let oldMiss = 0;
  for (let n = 0; n < size; n++) {
    const miss = (predict(rule, g, n) - g[n] + MOD) % MOD;
    if (miss === 0) continue;
    if (rule.length === 0) {
      rule = new Array(n + 1).fill(0);
      oldAt = n;
      oldMiss = miss;
    } else {
      const f = mul(miss, power(oldMiss, MOD - 2));
      const shift = n - oldAt;
      const fix = new Array(Math.max(rule.length, shift + old.length)).fill(0);
      fix[shift - 1] = f;
      for (let j = 0; j < old.length; j++) fix[shift + j] = mul(MOD - f, old[j]);
      for (let j = 0; j < rule.length; j++) fix[j] = (fix[j] + rule[j]) % MOD;
      if (fix.length > rule.length) {
        old = rule;
        oldAt = n;
        oldMiss = miss;
      }
      rule = fix;
    }
    if (rule.length > k) return null;
  }
  return rule;
}

// Works if the first half is clean: [index of the wrong reading (-1: none), its true value], else null.
function repair(readings, k) {
  const g = readings.slice();
  const rule = shortestRule(g, 3 * k, k);
  if (rule === null || (rule.length > 0 && rule[rule.length - 1] === 0)) return null;
  let place = -1;
  let value = 0;
  for (let n = 3 * k; n < 6 * k; n++) {
    const expected = predict(rule, g, n);
    if (expected === g[n]) continue;
    if (place >= 0) return null;
    place = n;
    value = g[n] = expected;
  }
  return [place, value];
}

// Return [place, true value], or [0, 0] if nothing is wrong.
function findMistake(k, readings) {
  const found = repair(readings, k);
  if (found !== null) return [found[0] + 1, found[1]];
  const [place, value] = repair(readings.slice().reverse(), k);
  return [6 * k - place, value];
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const [place, value] = findMistake(data[0], data.slice(1));
console.log(place === 0 ? "0" : `${place} ${value}`);
