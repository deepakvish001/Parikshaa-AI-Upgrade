const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// table[c][r]: the least cost of c items whose remainders add to r; items: [remainder, cost]
function swapTable(items, m) {
  const table = Array.from({ length: m }, () => new Array(m).fill(Infinity));
  table[0][0] = 0;
  for (const [residue, cost] of items) {
    for (let c = m - 1; c > 0; c--) {
      const old = table[c - 1], row = table[c];
      for (let r = 0; r < m; r++) {
        const x = old[r >= residue ? r - residue : r - residue + m] + cost;
        if (x < row[r]) row[r] = x;
      }
    }
  }
  return table;
}

// Return the largest total of exactly k cards with the remainder r, or null.
function bestTotal(cards, k, m, r) {
  const a = Float64Array.from(cards).sort().reverse();
  const total = a.slice(0, k).reduce((s, x) => s + x, 0);
  const rest = (x) => ((x % m) + m) % m;
  const few = (part, sign) => {
    const kept = new Array(m).fill(0), items = [];
    for (const x of part) {
      if (kept[rest(x)] < m - 1) {
        kept[rest(x)]++;
        items.push([rest(x), sign * x]);
      }
    }
    return items;
  };
  const out = swapTable(few(a.slice(0, k).reverse(), 1), m);
  const into = swapTable(few(a.slice(k), -1), m);
  let best = Infinity;
  for (let c = 0; c < m; c++) {
    for (let x = 0; x < m; x++) {
      best = Math.min(best, out[c][x] + into[c][rest(r - total + x)]);
    }
  }
  return best === Infinity ? null : total - best;
}

const [n, k, m, r] = data;
const answer = bestTotal(data.slice(4, 4 + n), k, m, r);
console.log(answer === null ? "IMPOSSIBLE" : String(answer));
