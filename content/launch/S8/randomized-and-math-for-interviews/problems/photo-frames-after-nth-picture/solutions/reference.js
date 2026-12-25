const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// draws[0] is r_(k+1). Each query is [t, f]. Return the answers.
function framePhotos(n, k, draws, queries) {
  const history = [[]];
  for (let f = 1; f <= k; f++) history.push([f]);
  for (let i = k + 1; i <= n; i++) {
    const p = (draws[i - k - 1] % i) + 1;
    if (p <= k) history[p].push(i);
  }
  return queries.map(([t, f]) => {
    const list = history[f];
    let lo = 0;
    let hi = list.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (list[mid] <= t) lo = mid + 1;
      else hi = mid;
    }
    return lo ? list[lo - 1] : 0;
  });
}

const [n, k, q] = data;
const draws = data.slice(3, 3 + n - k);
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[3 + n - k + 2 * i], data[4 + n - k + 2 * i]]);
console.log(framePhotos(n, k, draws, queries).join("\n"));
