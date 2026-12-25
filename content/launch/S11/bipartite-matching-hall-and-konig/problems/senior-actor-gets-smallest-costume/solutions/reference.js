const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs holds [x, c], numbered from 1. Return n costume numbers.
function castBySeniority(n, m, pairs) {
  const fits = Array.from({ length: n + 1 }, () => []);
  const fans = Array.from({ length: m + 1 }, () => []);
  for (const [x, c] of pairs) {
    fits[x].push(c);
    fans[c].push(x);
  }
  for (const row of fits) row.sort((p, q) => p - q);
  const mine = new Array(n + 1).fill(0);
  const owner = new Array(m + 1).fill(0);
  const locked = new Uint8Array(m + 1);
  const place = (x, seen) => {
    for (const c of fits[x]) {
      if (locked[c] || seen[c]) continue;
      seen[c] = 1;
      if (!owner[c] || place(owner[c], seen)) {
        owner[c] = x;
        mine[x] = c;
        return true;
      }
    }
    return false;
  };
  for (let x = 1; x <= n; x++) place(x, new Uint8Array(m + 1));
  for (let i = 1; i <= n; i++) {
    const old = mine[i];
    const movable = new Uint8Array(n + 1);
    let idle = false;
    if (old) {
      const todo = [];
      for (let c = 1; c <= m; c++) if (!owner[c]) todo.push(c);
      todo.push(old);
      for (let h = 0; h < todo.length; h++) {
        const d = todo[h];
        for (const j of fans[d]) {
          if (j <= i || movable[j] || mine[j] === d) continue;
          movable[j] = 1;
          if (mine[j]) todo.push(mine[j]);
          else idle = true;
        }
      }
    }
    for (const c of fits[i]) {
      if (locked[c]) continue;
      if (old && c >= old) break;
      const j = owner[c];
      if (!old || !j || idle || movable[j]) {
        if (old) owner[old] = 0;
        if (j) mine[j] = 0;
        owner[c] = i;
        mine[i] = c;
        locked[c] = 1;
        if (old && j) {
          const seen = new Uint8Array(m + 1);
          for (let f = i + 1; f <= n; f++) if (!mine[f] && place(f, seen)) break;
        }
        break;
      }
    }
    if (mine[i]) locked[mine[i]] = 1;
  }
  return mine.slice(1);
}

const pairs = [];
for (let i = 0; i < data[2]; i++) pairs.push([data[3 + 2 * i], data[4 + 2 * i]]);
const answer = castBySeniority(data[0], data[1], pairs);
console.log(answer.filter((c) => c).length);
console.log(answer.join(" "));
