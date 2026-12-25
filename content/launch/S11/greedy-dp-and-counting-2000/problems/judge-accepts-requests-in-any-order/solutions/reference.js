const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function totalHeld(T, l, r) {
  const mod = 1000000007;
  const mul = (a, b) => ((a * (b >>> 16)) % mod * 65536 + a * (b & 65535)) % mod;
  const n = l.length;
  const inverse = [0, 1];
  for (let i = 2; i <= n; i++) inverse.push(mul(mod - Math.floor(mod / i), inverse[mod % i]));
  const table = () => Array.from({ length: T + 2 }, () => new Array(T + 2).fill(0));
  const starts = table(), ends = table(), inside = table(), best = table();
  for (let i = 0; i < n; i++) {
    starts[l[i]][r[i]]++;
    ends[r[i]][l[i]]++;
  }
  for (let x = 1; x <= T; x++) {
    for (let y = 1; y <= T; y++) starts[x][y] += starts[x][y - 1];
    for (let y = T; y >= 1; y--) ends[x][y] += ends[x][y + 1];
  }
  for (let x = T; x >= 1; x--)
    for (let y = 1; y <= T; y++) inside[x][y] = inside[x + 1][y] + starts[x][y];
  for (let len = 1; len <= T; len++) {
    for (let L = 1; L + len - 1 <= T; L++) {
      const R = L + len - 1;
      const total = inside[L][R];
      let value = 0;
      if (total) {
        let sum = 0;
        for (let x = L; x <= R; x++) sum = (sum + mul(best[L][x - 1], starts[x][R]) + mul(best[x + 1][R], ends[x][L])) % mod;
        value = (1 + mul(sum, inverse[total])) % mod;
      }
      best[L][R] = value;
    }
  }
  let answer = best[1][T];
  for (let i = 2; i <= n; i++) answer = mul(answer, i);
  return answer;
}

const T = data[0], n = data[1];
const l = [], r = [];
for (let i = 0; i < n; i++) {
  l.push(data[2 + 2 * i]);
  r.push(data[3 + 2 * i]);
}
console.log(String(totalHeld(T, l, r)));
