const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// c has the n customer numbers in register order. Return one answer for each [x, y] in queries.
function countBefore(n, c, queries) {
  const where = Array.from({ length: n + 1 }, () => []);
  for (let line = 0; line < n; line++) where[c[line]].push(line);
  const below = (a, value) => {
    let lo = 0;
    let hi = a.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] < value) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const known = new Map();
  const answers = [];
  for (const [x, y] of queries) {
    const key = x * (n + 1) + y;
    let total = known.get(key);
    if (total === undefined) {
      const first = where[x];
      const second = where[y];
      total = 0;
      if (first.length <= second.length) {
        for (const i of first) total += second.length - below(second, i + 1);
      } else {
        for (const j of second) total += below(first, j);
      }
      known.set(key, total);
    }
    answers.push(total);
  }
  return answers;
}

const n = data[0];
const q = data[1];
const c = data.slice(2, 2 + n);
const queries = [];
for (let k = 0; k < q; k++) queries.push([data[2 + n + 2 * k], data[3 + n + 2 * k]]);
console.log(countBefore(n, c, queries).join("\n"));
