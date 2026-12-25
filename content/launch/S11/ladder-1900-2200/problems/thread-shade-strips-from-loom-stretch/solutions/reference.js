const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[1..n] are the colour sets, queries holds [l, r]. Return one count a query.
function shadeCounts(n, a, queries) {
  const asked = Array.from({ length: n + 1 }, () => []);
  queries.forEach(([l, r], k) => asked[r].push([l, k]));
  const best = new Int32Array(1 << 20);
  const tree = new Int32Array(n + 1);
  const answer = new Array(queries.length).fill(0);
  let shades = 0;
  let ending = [];
  for (let r = 1; r <= n; r++) {
    const grown = [[a[r], r]];
    for (const [shade, start] of ending) {
      const mix = shade | a[r];
      if (mix !== grown[grown.length - 1][0]) grown.push([mix, start]);
    }
    ending = grown;
    for (const [shade, start] of ending) {
      const old = best[shade];
      if (start <= old) continue;
      best[shade] = start;
      if (old) {
        for (let i = old; i <= n; i += i & -i) tree[i]--;
      } else {
        shades++;
      }
      for (let i = start; i <= n; i += i & -i) tree[i]++;
    }
    for (const [l, k] of asked[r]) {
      let total = shades;
      for (let i = l - 1; i > 0; i &= i - 1) total -= tree[i];
      answer[k] = total;
    }
  }
  return answer;
}

const n = data[0];
const q = data[1];
const a = [0].concat(data.slice(2, 2 + n));
const queries = [];
for (let k = 0; k < q; k++) queries.push([data[2 + n + 2 * k], data[3 + n + 2 * k]]);
console.log(shadeCounts(n, a, queries).join("\n"));
