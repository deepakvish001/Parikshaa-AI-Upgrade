const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the expected number of further spins, modulo 10^9 + 7.
function spinsLeft(k, w, h) {
  const mod = 1000000007;
  const m = w.length;
  const pi = new Int32Array(m + 1);
  let j = 0;
  for (let i = 1; i < m; i++) {
    while (j > 0 && w[i] !== w[j]) j = pi[j];
    if (w[i] === w[j]) j++;
    pi[i + 1] = j;
  }
  j = 0;
  for (const ch of h) {
    while (j > 0 && ch !== w[j]) j = pi[j];
    if (ch === w[j]) j++;
    if (j === m) return 0;
  }
  const value = new Array(m + 1).fill(0);
  let power = 1;
  for (let x = 1; x <= m; x++) {
    power = (power * k) % mod;
    value[x] = (power + value[pi[x]]) % mod;
  }
  return (value[m] - value[j] + mod) % mod;
}

console.log(String(spinsLeft(Number(data[0]), data[1], data[2] === "-" ? "" : data[2])));
