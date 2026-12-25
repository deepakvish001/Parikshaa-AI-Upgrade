const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007n;

// weights[j] belongs to letter j. Return t.length + 1 numbers, modulo 1000000007.
function moreKeys(weights, w, t) {
  const M = 1000000007;
  const mulMod = (a, b) => (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;
  const total = weights.reduce((x, y) => x + y, 0);
  const cost = weights.map((c) => {
    let inverse = 1n, rest = BigInt(c);
    for (let e = MOD - 2n; e > 0n; e >>= 1n, rest = (rest * rest) % MOD)
      if (e & 1n) inverse = (inverse * rest) % MOD;
    return Number((BigInt(total) * inverse) % MOD);
  });
  const m = w.length;
  const fail = new Int32Array(m + 1);
  const head = new Array(m + 1).fill(0);
  let product = 1, state = 0;
  for (let i = 1; i <= m; i++) {
    if (i > 1) {
      while (state && w[i - 1] !== w[state]) state = fail[state];
      if (w[i - 1] === w[state]) state++;
      fail[i] = state;
    }
    product = mulMod(product, cost[w.charCodeAt(i - 1) - 97]);
    head[i] = (head[fail[i]] + product) % M;
  }
  const answers = [head[m]];
  state = 0;
  for (const letter of t) {
    if (state < m) {
      while (state && letter !== w[state]) state = fail[state];
      if (letter === w[state]) state++;
    }
    answers.push((head[m] - head[state] + M) % M);
  }
  return answers;
}

const k = Number(data[0]);
const weights = data.slice(1, k + 1).map(Number);
console.log(moreKeys(weights, data[k + 1], data[k + 2]).join(" "));
