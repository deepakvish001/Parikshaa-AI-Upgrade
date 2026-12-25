const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

// s is the practice list, k the most equal songs in a row. Return the count modulo MOD.
function countSets(s, k) {
  const ends = Array.from({ length: 26 }, () => new Array(k).fill(0));
  const group = new Array(26).fill(0);
  let total = 0;
  for (const ch of s) {
    const c = ch.charCodeAt(0) - 97;
    const first = (1 + total - group[c] + MOD) % MOD;
    const row = ends[c];
    const dropped = row.pop();
    row.unshift(first);
    const fresh = (group[c] + first - dropped + MOD) % MOD;
    total = (total + fresh - group[c] + MOD) % MOD;
    group[c] = fresh;
  }
  return total;
}

console.log(String(countSets(data[2], Number(data[1]))));
