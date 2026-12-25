const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// notes[i] = [a, b, d]: a earns d more than b. Return one number per note, -1 for a thrown-away one.
function gapPairs(n, k, notes) {
  const group = new Int32Array(n + 1), wage = new Array(n + 1).fill(0), members = [], seen = [], out = [];
  for (let i = 0; i <= n; i++) {
    group[i] = i;
    members.push([i]);
    seen.push(new Map([[0, 1]]));
  }
  let total = 0;
  for (let [a, b, d] of notes) {
    let x = group[a], y = group[b];
    if (x === y) {
      if (wage[a] - wage[b] !== d) {
        out.push(-1);
        continue;
      }
    } else {
      if (members[x].length < members[y].length) {
        [a, b, x, y] = [b, a, y, x];
        d = -d;
      }
      const shift = wage[a] - d - wage[b], table = seen[x];
      for (const w of members[y]) {
        const value = wage[w] + shift;
        total += table.get(value - k) || 0;
        if (k) total += table.get(value + k) || 0;
      }
      for (const w of members[y]) {
        wage[w] += shift;
        group[w] = x;
        table.set(wage[w], (table.get(wage[w]) || 0) + 1);
        members[x].push(w);
      }
      members[y] = [];
      seen[y] = null;
    }
    out.push(total);
  }
  return out;
}

const [n, q, k] = data;
const notes = [];
for (let i = 0; i < q; i++) notes.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(gapPairs(n, k, notes).join("\n"));
