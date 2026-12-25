const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs[i] = [actor, costume] from 1. Return the largest safe t, or -1.
function safeLosses(a, b, pairs) {
  const rows = Array.from({ length: a }, () => []);
  for (const [x, y] of pairs) rows[x - 1].push(y - 1);
  let owner = new Int32Array(b).fill(-1);
  const seen = new Uint8Array(b);
  const place = (x, holder) => {
    for (const y of rows[x]) {
      if (seen[y]) continue;
      seen[y] = 1;
      if (owner[y] < 0 || place(owner[y], owner[y])) {
        owner[y] = holder;
        return true;
      }
    }
    return false;
  };
  for (let x = 0; x < a; x++) {
    seen.fill(0);
    if (!place(x, x)) return -1;
  }
  let best = b;
  for (let x = 0; x < a; x++) {
    const saved = owner.slice();
    let extra = 0;
    while (extra < best) {
      seen.fill(0);
      if (!place(x, x)) break;
      extra++;
    }
    best = extra;
    owner = saved;
  }
  return best;
}

const [a, b, k] = data;
const pairs = [];
for (let i = 0; i < k; i++) pairs.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(safeLosses(a, b, pairs));
