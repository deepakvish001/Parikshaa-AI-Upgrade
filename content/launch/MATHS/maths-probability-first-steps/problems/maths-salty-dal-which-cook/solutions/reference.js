const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries holds [l, r, j, s], cooks numbered from 1. Return [a, b] per query, or null for an impossible taste.
function whoCooked(w, p, queries) {
  const salty = [0];
  const fine = [0];
  for (let i = 0; i < w.length; i++) {
    salty.push(salty[i] + w[i] * p[i]);
    fine.push(fine[i] + w[i] * (100 - p[i]));
  }
  return queries.map(([l, r, j, s]) => {
    const pre = s === 1 ? salty : fine;
    const total = pre[r] - pre[l - 1];
    if (total === 0) return null;
    const own = pre[j] - pre[j - 1];
    let g = own, h = total;
    while (h !== 0) [g, h] = [h, g % h];
    return [own / g, total / g];
  });
}

const n = data[0];
const q = data[1];
const queries = [];
for (let i = 0; i < q; i++) queries.push(data.slice(2 + 2 * n + 4 * i, 6 + 2 * n + 4 * i));
const answers = whoCooked(data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n), queries);
console.log(answers.map((x) => (x === null ? "-1" : x.join(" "))).join("\n"));
