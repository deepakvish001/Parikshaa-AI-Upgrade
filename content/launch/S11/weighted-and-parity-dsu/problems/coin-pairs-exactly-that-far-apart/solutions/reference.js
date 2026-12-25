const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// notes holds [a, b, d]. Return one number per note.
function pairCounts(n, t, notes) {
  const group = new Int32Array(n + 1);
  const value = new Array(n + 1).fill(0);
  const members = new Array(n + 1).fill(null);
  const table = new Array(n + 1).fill(null);
  for (let i = 0; i <= n; i++) group[i] = i;
  let pairs = 0;
  const out = [];
  for (const [a, b, d] of notes) {
    let ra = group[a], rb = group[b];
    if (ra !== rb) {
      for (const r of [ra, rb])
        if (members[r] === null) {
          members[r] = [r];
          table[r] = new Map([[0, 1]]);
        }
      let shift = value[a] + d - value[b];
      if (members[ra].length < members[rb].length) {
        [ra, rb] = [rb, ra];
        shift = -shift;
      }
      const big = table[ra];
      for (const [key, many] of table[rb]) {
        const v = key + shift;
        pairs += many * (big.get(v + t) || 0);
        if (t) pairs += many * (big.get(v - t) || 0);
      }
      for (const coin of members[rb]) {
        group[coin] = ra;
        value[coin] += shift;
        big.set(value[coin], (big.get(value[coin]) || 0) + 1);
        members[ra].push(coin);
      }
      members[rb] = table[rb] = null;
    }
    out.push(pairs);
  }
  return out;
}

const n = data[0], q = data[1], t = data[2];
const notes = [];
for (let i = 0; i < q; i++) notes.push([data[3 + 3 * i], data[4 + 3 * i], data[5 + 3 * i]]);
console.log(pairCounts(n, t, notes).join("\n"));
