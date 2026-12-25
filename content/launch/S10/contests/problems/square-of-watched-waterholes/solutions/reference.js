const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;
const mul = (a, b) => ((((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD);
const power = (a, e) => {
  let out = 1;
  for (; e > 0; e = Math.floor(e / 2), a = mul(a, a)) if (e % 2) out = mul(out, a);
  return out;
};

// patrols holds [l, r, p]. Return the expected grant modulo 998244353.
function expectedGrant(n, patrols) {
  const hundred = power(100, MOD - 2), keep = [0], back = [0];
  for (let p = 1; p < 100; p++) {
    keep.push(mul(100 - p, hundred));
    back.push(power(keep[p], MOD - 2));
  }
  const starts = Array.from({ length: n + 2 }, () => []), ends = Array.from({ length: n + 2 }, () => []);
  for (const [l, r, p] of patrols) {
    starts[l].push(p);
    ends[r + 1].push([l, p]);
  }
  let size = 1;
  while (size <= n) size *= 2;
  const value = new Array(2 * size).fill(0), lazy = new Array(2 * size).fill(1);
  const pull = (node) => (value[node] = mul((value[2 * node] + value[2 * node + 1]) % MOD, lazy[node]));
  const scale = (count, factor) => {
    for (let node = size + count; node > 1; ) {
      if (node & 1) {
        value[node - 1] = mul(value[node - 1], factor);
        lazy[node - 1] = mul(lazy[node - 1], factor);
      }
      node >>= 1;
      pull(node);
    }
  };
  let alone = 1, single = 0, pairs = 0;
  for (let y = 1; y <= n; y++) {
    const before = alone;
    for (const p of starts[y]) alone = mul(alone, keep[p]);
    for (const [, p] of ends[y]) alone = mul(alone, back[p]);
    if (y > 1) {
      let node = size + y - 2;
      value[node] = before;
      for (node >>= 1; node > 0; node >>= 1) pull(node);
    }
    for (const [l, p] of ends[y]) if (l > 1) scale(l - 1, back[p]);
    for (const p of starts[y]) if (y > 1) scale(y - 1, keep[p]);
    single = (single + alone) % MOD;
    pairs = (pairs + value[1]) % MOD;
  }
  const all = (n * n) % MOD;
  return (((all - ((2 * n * single) % MOD) + single + 2 * pairs) % MOD) + MOD) % MOD;
}

const [n, m] = data;
const patrols = Array.from({ length: m }, (_, i) => data.slice(2 + 3 * i, 5 + 3 * i));
console.log(String(expectedGrant(n, patrols)));
