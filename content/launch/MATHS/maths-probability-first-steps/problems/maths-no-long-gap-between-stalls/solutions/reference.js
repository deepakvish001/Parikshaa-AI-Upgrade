const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const P = 998244353;

// a * b mod P without leaving exact Number range
const mul = (a, b) => (((a * (b >>> 16)) % P) * 65536 + a * (b & 65535)) % P;

function power(b, e) {
  let r = 1;
  while (e > 0) {
    if (e & 1) r = mul(r, b);
    b = mul(b, b);
    e >>= 1;
  }
  return r;
}
// Return the chance that all k gaps are at most M, modulo P.
function noLongGap(k, L, M) {
  const inv = new Array(k + 2).fill(1);
  for (let i = 2; i <= k; i++) inv[i] = mul(P - Math.floor(P / i), inv[P % i]);
  const share = power(L, P - 2);
  let total = 0, ways = 1;
  for (let j = 0; j <= k && j * M < L; j++) {
    const term = mul(ways, power(mul(L - j * M, share), k - 1));
    total = (j % 2 === 0 ? total + term : total - term + P) % P;
    if (j < k) ways = mul(mul(ways, k - j), inv[j + 1]);
  }
  return total;
}

console.log(String(noLongGap(data[0], data[1], data[2])));
