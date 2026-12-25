const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function exactGroups(m, a, orders) {
  const code = new Int32Array(1 << m);
  let total = 1;
  for (let j = 0; j < m; j++) {
    for (let s = 0; s < 1 << j; s++) code[s | (1 << j)] = code[s] + total;
    total *= 3;
  }
  const cnt = new Int32Array(total);
  for (const x of a) cnt[code[x]]++;
  for (let step = 1; step < total; step *= 3)
    for (let start = 0; start < total; start += 3 * step)
      for (let i = start; i < start + step; i++) cnt[i + 2 * step] = cnt[i] + cnt[i + step];
  const power = new Int32Array(a.length + 1);
  power[0] = 1;
  for (let i = 1; i <= a.length; i++) power[i] = (power[i - 1] * 2) % MOD;
  const groups = new Int32Array(total);
  for (let i = 0; i < total; i++) groups[i] = (power[cnt[i]] - 1 + MOD) % MOD;
  for (let step = 1; step < total; step *= 3)
    for (let start = 0; start < total; start += 3 * step)
      for (let i = start; i < start + step; i++) {
        const rest = groups[i + 2 * step] - groups[i] - groups[i + step];
        groups[i + 2 * step] = ((rest % MOD) + MOD) % MOD;
      }
  return orders.map(([x, y]) => (x & ~y ? 0 : groups[code[x] + 2 * code[y ^ x]]));
}

const n = data[0], q = data[1], m = data[2];
const a = data.slice(3, 3 + n);
const orders = [];
for (let i = 0; i < q; i++) orders.push([data[3 + n + 2 * i], data[4 + n + 2 * i]]);
console.log(exactGroups(m, a, orders).join(" "));
