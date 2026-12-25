const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// s: the digits. queries: pairs [a, b], positions start at 1. Return the answers.
function longestSame(s, queries) {
  const n = s.length;
  const mods = [67108859, 67108837];
  const tables = mods.map((mod) => {
    const base = 1000 + Math.floor(Math.random() * (mod - 2000));
    const pref = new Array(n).fill(0);
    const power = new Array(n).fill(1);
    for (let i = 0; i + 1 < n; i++) {
      const step = (s.charCodeAt(i + 1) - s.charCodeAt(i) + 10) % 10;
      pref[i + 1] = (pref[i] * base + step + 1) % mod;
      power[i + 1] = (power[i] * base) % mod;
    }
    return { mod, pref, power };
  });
  return queries.map(([x, y]) => {
    const a = x - 1, b = y - 1;
    let lo = 0, hi = n - 1 - Math.max(a, b);
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      const same = tables.every(({ mod, pref, power }) => (pref[a + mid] - pref[b + mid] - (((pref[a] - pref[b] + mod) % mod) * power[mid]) % mod) % mod === 0);
      if (same) lo = mid;
      else hi = mid - 1;
    }
    return lo + 1;
  });
}

const q = Number(data[1]);
const queries = [];
for (let i = 0; i < q; i++) queries.push([Number(data[3 + 2 * i]), Number(data[4 + 2 * i])]);
console.log(longestSame(data[2], queries).join("\n"));
