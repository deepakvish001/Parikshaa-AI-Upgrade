const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// mint is 0-based: mint[i] is the mint of tray i. Return one count for each question (a[k], b[k]).
function mintPairs(n, D, mint, a, b) {
  const limit = Math.max(1, Math.floor(Math.sqrt(n)));
  const trays = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n; i++) trays[mint[i]].push(i);
  const after = new Map(), ahead = new Map();
  const out = [];
  for (let k = 0; k < a.length; k++) {
    const x = a[k], y = b[k];
    const first = trays[x], second = trays[y];
    let total = 0;
    if (first.length > limit) {
      let table = after.get(x);
      if (!table) {
        table = new Float64Array(n + 1);
        let inside = 0;
        for (let j = 0; j < n; j++) {
          if (j > D && mint[j - D - 1] === x) inside--;
          table[mint[j]] += inside;
          if (mint[j] === x) inside++;
        }
        after.set(x, table);
      }
      total = table[y];
    } else if (second.length > limit) {
      let table = ahead.get(y);
      if (!table) {
        table = new Float64Array(n + 1);
        let inside = 0;
        for (let i = n - 1; i >= 0; i--) {
          if (i + D + 1 < n && mint[i + D + 1] === y) inside--;
          table[mint[i]] += inside;
          if (mint[i] === y) inside++;
        }
        ahead.set(y, table);
      }
      total = table[x];
    } else {
      let low = 0, high = 0;
      for (const i of first) {
        while (low < second.length && second[low] <= i) low++;
        while (high < second.length && second[high] <= i + D) high++;
        total += high - low;
      }
    }
    out.push(total);
  }
  return out;
}

const n = data[0], q = data[1], D = data[2];
const mint = data.slice(3, 3 + n);
const a = [], b = [];
for (let k = 0; k < q; k++) {
  a.push(data[3 + n + 2 * k]);
  b.push(data[4 + n + 2 * k]);
}
console.log(mintPairs(n, D, mint, a, b).join("\n"));
