const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// boss[i] is the boss of agent i for i = 2..n. Return the count modulo 998244353.
function countLines(n, boss, m) {
  const mod = 998244353;
  // a * b % mod without leaving the exact range of numbers
  const times = (a, b) => ((((a * (b >>> 15)) % mod) * 32768 + a * (b & 32767)) % mod);
  const ways = [];
  for (let v = 0; v <= n; v++) ways.push([Int32Array.of(1), Int32Array.of(0), Int32Array.of(0)]);
  for (let child = n; child > 1; child--) {
    const parent = boss[child];
    const [c0, c1, c2] = ways[child];
    const up = ways[parent];
    const s = c0.length, t = up[0].length;
    const merged = [new Int32Array(s + t), new Int32Array(s + t), new Int32Array(s + t)];
    for (let j = 0; j < s; j++) {
      const free = (c0[j] + c1[j]) % mod;
      const cut = (c0[j] + 2 * (c1[j] + c2[j])) % mod;
      for (let d = 0; d < 3; d++) {
        const from = up[d], to = merged[d];
        if (cut) for (let i = 0; i < t; i++) if (from[i]) to[i + j] = (to[i + j] + times(from[i], cut)) % mod;
        if (d < 2 && free) {
          const next = merged[d + 1];
          for (let i = 0; i < t; i++) if (from[i]) next[i + j + 1] = (next[i + j + 1] + times(from[i], free)) % mod;
        }
      }
    }
    ways[child] = null;
    ways[parent] = merged;
  }
  const factorial = [1], inverse = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) factorial.push(times(factorial[i - 1], i));
  let base = factorial[n];
  for (let e = mod - 2; e > 0; e = Math.floor(e / 2)) {
    if (e % 2) inverse[n] = times(inverse[n], base);
    base = times(base, base);
  }
  for (let i = n; i > 0; i--) inverse[i - 1] = times(inverse[i], i);
  let answer = 0;
  for (let j = m; j < n; j++) {
    const total = (ways[1][0][j] + 2 * (ways[1][1][j] + ways[1][2][j])) % mod;
    const term = times(times(times(times(factorial[j], inverse[m]), inverse[j - m]), total), factorial[n - j]);
    answer = (answer + ((j - m) % 2 ? mod - term : term)) % mod;
  }
  return answer;
}

const n = data[0], m = data[1];
const boss = [0, 0, ...data.slice(2)];
console.log(countLines(n, boss, m));
