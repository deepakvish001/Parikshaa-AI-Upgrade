const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 1000000007;

function times(a, b) {
  return (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;
}

// Return the rewrites added over all n! orders, modulo 1000000007.
function totalRewrites(s) {
  const n = s.length;
  const order = Int32Array.from(s).sort();
  const inverse = new Array(n + 2).fill(1);
  for (let i = 2; i <= n; i++) inverse[i] = (M - times(Math.floor(M / i), inverse[M % i])) % M;
  let factorial = 1;
  for (let i = 2; i <= n; i++) factorial = times(factorial, i);
  let total = 0;
  let first = 0;
  for (let i = 0; i < n; i++) {
    if (i === 0 || order[i] !== order[i - 1]) first = i;
    total = (total + times(factorial, inverse[n - first])) % M;
  }
  return total;
}

console.log(String(totalRewrites(data.slice(1))));
