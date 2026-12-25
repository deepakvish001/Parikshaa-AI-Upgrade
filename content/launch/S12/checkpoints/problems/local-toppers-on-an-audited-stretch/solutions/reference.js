const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries holds pairs [l, r], 1-based. Return the number of local toppers of each.
function localToppers(d, votes, queries) {
  const n = votes.length;
  const low = new Int32Array(n + 1);
  const high = new Int32Array(n + 1).fill(n + 1);
  let st = [];
  for (let i = 1; i <= n; i++) {
    while (st.length && votes[st[st.length - 1] - 1] < votes[i - 1]) st.pop();
    if (st.length && i - st[st.length - 1] <= d) low[i] = st[st.length - 1];
    st.push(i);
  }
  st = [];
  for (let i = n; i >= 1; i--) {
    while (st.length && votes[st[st.length - 1] - 1] < votes[i - 1]) st.pop();
    if (st.length && st[st.length - 1] - i <= d) high[i] = st[st.length - 1];
    st.push(i);
  }
  const events = Array.from({ length: n + 2 }, () => []);
  const asked = Array.from({ length: n + 1 }, () => []);
  for (let i = 1; i <= n; i++) {
    events[low[i] + 1].push([i, 1]);
    events[i + 1].push([i, -1]);
  }
  queries.forEach(([l, r], k) => asked[l].push([r, k]));
  const tree = new Int32Array(n + 2);
  const add = (at, amount) => {
    for (; at <= n; at += at & -at) tree[at] += amount;
  };
  const answer = new Array(queries.length).fill(0);
  for (let l = 1; l <= n; l++) {
    for (const [i, sign] of events[l]) {
      add(i, sign);
      add(high[i], -sign);
    }
    for (const [r, k] of asked[l]) {
      let total = 0;
      for (let at = r; at > 0; at &= at - 1) total += tree[at];
      answer[k] = total;
    }
  }
  return answer;
}

const [n, q, d] = data;
const votes = data.slice(3, 3 + n);
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[3 + n + 2 * i], data[4 + n + 2 * i]]);
console.log(localToppers(d, votes, queries).join("\n"));
