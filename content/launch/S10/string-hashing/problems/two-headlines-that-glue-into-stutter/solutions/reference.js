const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = (1n << 61n) - 1n;

function countStutters(words) {
  const power = [1n];
  const seen = new Map();
  const pre = [];
  let total = 0;
  for (const w of words) {
    const p = [0n];
    for (let i = 0; i < w.length; i++) p.push((p[i] * 131542391n + BigInt(w.charCodeAt(i))) % MOD);
    while (power.length <= w.length) power.push((power[power.length - 1] * 131542391n) % MOD);
    const before = seen.get(p[w.length]) || 0;
    total += before;
    seen.set(p[w.length], before + 1);
    pre.push(p);
  }
  for (const p of pre) {
    const n = p.length - 1;
    for (let k = 1; k <= (n - 1) >> 1; k++) {
      if (p[k] === (p[n] - ((p[n - k] * power[k]) % MOD) + MOD) % MOD) {
        const middle = (p[n - k] - ((p[k] * power[n - 2 * k]) % MOD) + MOD) % MOD;
        total += seen.get(middle) || 0;
      }
    }
  }
  return total;
}

console.log(String(countStutters(data.slice(1))));
