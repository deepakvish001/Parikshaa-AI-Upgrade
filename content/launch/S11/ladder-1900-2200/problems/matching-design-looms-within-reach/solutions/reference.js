const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// c[i] is the design at place i + 1, queries holds [a, b]. Return one count a query.
function closePairs(n, d, c, queries) {
  const places = new Map();
  for (let i = 0; i < n; i++) {
    if (!places.has(c[i])) places.set(c[i], []);
    places.get(c[i]).push(i + 1);
  }
  const below = (list, value) => {
    let lo = 0;
    let hi = list.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (list[mid] < value) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const seen = new Map();
  const none = [];
  return queries.map(([a, b]) => {
    const key = Math.min(a, b) * 1000000 + Math.max(a, b);
    let total = seen.get(key);
    if (total === undefined) {
      let small = places.get(a) || none;
      let big = places.get(b) || none;
      if (small.length > big.length) [small, big] = [big, small];
      total = 0;
      for (const p of small) total += below(big, p + d + 1) - below(big, p - d);
      seen.set(key, total);
    }
    return total;
  });
}

const [n, q, d] = data;
const c = data.slice(3, 3 + n);
const queries = [];
for (let k = 0; k < q; k++) queries.push([data[3 + n + 2 * k], data[4 + n + 2 * k]]);
console.log(closePairs(n, d, c, queries).join("\n"));
