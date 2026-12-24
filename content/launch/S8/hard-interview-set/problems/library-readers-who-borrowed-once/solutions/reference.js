const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function onceOnly(ids, queries) {
  const n = ids.length;
  const tree = new Int32Array(n + 1);
  const add = (i, v) => {
    for (; i <= n; i += i & -i) tree[i] += v;
  };
  const upto = (i) => {
    let s = 0;
    for (; i > 0; i &= i - 1) s += tree[i];
    return s;
  };
  const order = queries.map((_, j) => j).sort((a, b) => queries[a][1] - queries[b][1]);
  const answers = new Array(queries.length).fill(0);
  const last = new Map(), before = new Map();
  let nxt = 0;
  for (let r = 1; r <= n; r++) {
    const x = ids[r - 1];
    const p1 = last.get(x) || 0, p2 = before.get(x) || 0;
    if (p1) add(p1, -2);
    if (p2) add(p2, 1);
    add(r, 1);
    last.set(x, r);
    before.set(x, p1);
    while (nxt < queries.length && queries[order[nxt]][1] === r) {
      const j = order[nxt++];
      answers[j] = upto(r) - upto(queries[j][0] - 1);
    }
  }
  return answers;
}

const [n, q] = data;
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[n + 2 + 2 * i], data[n + 3 + 2 * i]]);
console.log(onceOnly(data.slice(2, n + 2), queries).join("\n"));
