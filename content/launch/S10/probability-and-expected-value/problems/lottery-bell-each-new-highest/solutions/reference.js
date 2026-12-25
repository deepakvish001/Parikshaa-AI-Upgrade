const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 998244353;
const mul = (a, b) => (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;

function bellRings(a) {
  const n = a.length;
  const inv = new Array(n + 1).fill(1);
  for (let i = 2; i <= n; i++) inv[i] = mul(M - Math.floor(M / i), inv[M % i]);
  a.sort((x, y) => y - x);
  let answer = 0;
  let start = 0;
  for (let end = 0; end < n; end++) {
    if (end + 1 === n || a[end + 1] !== a[end]) {
      answer = (answer + mul(end + 1 - start, inv[end + 1])) % M;
      start = end + 1;
    }
  }
  return answer;
}

console.log(bellRings(data.slice(1)));
