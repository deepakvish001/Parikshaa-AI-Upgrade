const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function expectedBonus(n, k, a) {
  const M = 998244353;
  const mul = (x, y) => ((((x * (y >>> 16)) % M) * 65536) + x * (y & 65535)) % M;
  const power = (b, e) => {
    let r = 1;
    for (; e > 0; e >>= 1, b = mul(b, b)) if (e & 1) r = mul(r, b);
    return r;
  };
  const hundred = power(100, M - 2);
  const chance = [], inverse = [];
  for (let x = 0; x <= 100; x++) {
    chance.push(mul(x, hundred));
    inverse.push(power(chance[x], M - 2));
  }
  const f = new Array(n + 1).fill(0), g = new Array(n + 1).fill(0), before = new Array(n + 1).fill(0);
  let window = 1, answer = 0, zeros = 0;
  for (let i = 1; i <= n; i++) {
    if (a[i - 1]) window = mul(window, chance[a[i - 1]]);
    else zeros++;
    if (i > k) {
      if (a[i - k - 1]) window = mul(window, inverse[a[i - k - 1]]);
      else zeros--;
    }
    if (i >= k && !zeros) {
      const j = i - k;
      const taken = j ? (1 - chance[a[j - 1]] + M) % M : 1;
      f[i] = mul(window, (f[j] + taken) % M);
      g[i] = mul(window, (g[j] + f[j] + (j ? mul(taken, before[j - 1]) : 0)) % M);
    }
    before[i] = (before[i - 1] + f[i]) % M;
    answer = (answer + f[i] + 2 * g[i]) % M;
  }
  return answer;
}

console.log(expectedBonus(data[0], data[1], data.slice(2)));
