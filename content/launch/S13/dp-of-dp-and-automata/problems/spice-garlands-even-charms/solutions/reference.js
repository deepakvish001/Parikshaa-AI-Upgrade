const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

// a * b % MOD without passing 2^53
const mul = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;

function powMod(a, e) {
  let r = 1;
  for (a %= MOD; e > 0; e = Math.floor(e / 2), a = mul(a, a)) if (e % 2) r = mul(r, a);
  return r;
}

function evenGarlands(n, k, charms) {
  // the automaton: state 0 is "nothing read", odd[s] = an odd number of charms ends in s
  const child = [new Array(k).fill(-1)];
  const odd = [0];
  for (const charm of charms) {
    let s = 0;
    for (const ch of charm) {
      const x = ch.charCodeAt(0) - 97;
      if (child[s][x] < 0) {
        child[s][x] = child.length;
        child.push(new Array(k).fill(-1));
        odd.push(0);
      }
      s = child[s][x];
    }
    odd[s] ^= 1;
  }
  const size = child.length;
  const back = new Array(size).fill(0);
  const order = [0];
  for (const s of order) {
    for (let x = 0; x < k; x++) {
      const t = child[s][x];
      const other = s ? child[back[s]][x] : 0;
      if (t < 0) {
        child[s][x] = other;
      } else {
        back[t] = other;
        odd[t] ^= odd[other];
        order.push(t);
      }
    }
  }

  const empty = () => Array.from({ length: size }, () => new Array(size).fill(0));
  const step = empty();
  for (let s = 0; s < size; s++) {
    for (const t of child[s]) step[s][t] = (step[s][t] + (odd[t] ? MOD - 1 : 1)) % MOD;
  }

  // traces of the first powers: even minus odd blocks of this length
  const traces = [size];
  let power = step;
  for (let i = 0; i < size; i++) {
    let sum = 0;
    for (let s = 0; s < size; s++) sum += power[s][s];
    traces.push(sum % MOD);
    const fresh = empty();
    for (let a = 0; a < size; a++) {
      for (let b = 0; b < size; b++) {
        if (!power[a][b]) continue;
        for (let c = 0; c < size; c++) {
          if (step[b][c]) fresh[a][c] = (fresh[a][c] + mul(power[a][b], step[b][c])) % MOD;
        }
      }
    }
    power = fresh;
  }

  // Newton's identities: x^size = rule[0] + rule[1] x + ... + rule[size-1] x^(size-1)
  const part = [1];
  const rule = new Array(size);
  for (let i = 1; i <= size; i++) {
    let total = 0;
    for (let j = 1; j <= i; j++) {
      const term = mul(traces[j], part[i - j]);
      total = (total + (j % 2 ? term : MOD - term)) % MOD;
    }
    part.push(mul(total, powMod(i, MOD - 2)));
    rule[size - i] = i % 2 ? part[i] : (MOD - part[i]) % MOD;
  }

  const signedBlocks = (d) => {
    let value = new Array(size).fill(0);
    value[0] = 1;
    for (const bit of d.toString(2)) {
      const square = new Array(2 * size).fill(0);
      const shift = bit === "1" ? 1 : 0;
      for (let i = 0; i < size; i++) {
        if (!value[i]) continue;
        for (let j = 0; j < size; j++) {
          square[i + j + shift] = (square[i + j + shift] + mul(value[i], value[j])) % MOD;
        }
      }
      for (let top = 2 * size - 1; top >= size; top--) {
        const x = square[top];
        if (!x) continue;
        for (let i = 0; i < size; i++) {
          if (rule[i]) square[top - size + i] = (square[top - size + i] + mul(x, rule[i])) % MOD;
        }
      }
      value = square.slice(0, size);
    }
    let sum = 0;
    for (let i = 0; i < size; i++) sum = (sum + mul(value[i], traces[i])) % MOD;
    return sum;
  };

  const primes = [];
  let rest = n;
  for (let q = 2; q * q <= rest; q++) {
    if (rest % q) continue;
    primes.push(q);
    while (rest % q === 0) rest /= q;
  }
  if (rest > 1) primes.push(rest);

  let answer = 0;
  for (let d = 1; d * d <= n; d++) {
    if (n % d) continue;
    for (const block of new Set([d, n / d])) {
      const times = n / block;
      let turns = times;
      for (const q of primes) if (times % q === 0) turns -= turns / q;
      let fixed = powMod(k, block);
      if (times % 2 === 1) fixed = mul((fixed + signedBlocks(block)) % MOD, (MOD + 1) / 2);
      answer = (answer + mul(turns, fixed)) % MOD;
    }
  }
  return mul(answer, powMod(n, MOD - 2));
}

console.log(evenGarlands(Number(data[0]), Number(data[1]), data.slice(3)));
