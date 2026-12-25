const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h[1..n] are the heights, queries holds [l, r]. Return one count a query.
function guidePairs(n, h, queries) {
  const ends = Array.from({ length: n + 1 }, () => []);
  const st = [];
  for (let j = 1; j <= n; j++) {
    while (st.length && h[st[st.length - 1]] < h[j]) ends[st.pop()].push(j);
    if (st.length) {
      const i = st[st.length - 1];
      ends[i].push(j);
      if (h[i] === h[j]) st.pop();
    }
    st.push(j);
  }
  const tree = new Int32Array(n + 1);
  const by = queries.map((_, k) => k).sort((a, b) => queries[b][0] - queries[a][0]);
  const answer = new Array(queries.length).fill(0);
  let nextLeft = n;
  for (const k of by) {
    let [l, r] = queries[k];
    while (nextLeft >= l) {
      for (let j of ends[nextLeft]) for (; j <= n; j += j & -j) tree[j]++;
      nextLeft--;
    }
    let total = 0;
    for (; r > 0; r &= r - 1) total += tree[r];
    answer[k] = total;
  }
  return answer;
}

const n = data[0];
const q = data[1];
const h = [0].concat(data.slice(2, 2 + n));
const queries = [];
for (let k = 0; k < q; k++) queries.push([data[2 + n + 2 * k], data[3 + n + 2 * k]]);
console.log(guidePairs(n, h, queries).join("\n"));
