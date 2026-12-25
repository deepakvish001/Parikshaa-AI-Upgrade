const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tubes[i] is taken out on day i+1 if i+1 <= d. Return d+1 counts.
function tallySlips(n, subject, amount, tubes, d) {
  const parent = new Int32Array(n + 1);
  const bag = new Array(n + 1);
  for (let i = 1; i <= n; i++) {
    parent[i] = i;
    bag[i] = new Map([[subject[i - 1], [Math.max(amount[i - 1], 0), Math.max(-amount[i - 1], 0)]]]);
  }
  let total = 0;
  const root = (a) => {
    while (parent[a] !== a) a = parent[a] = parent[parent[a]];
    return a;
  };
  const join = ([x, y]) => {
    let u = root(x);
    let v = root(y);
    if (u === v) return;
    if (bag[u].size < bag[v].size) [u, v] = [v, u];
    parent[v] = u;
    for (const [key, value] of bag[v]) {
      let have = bag[u].get(key);
      if (!have) bag[u].set(key, (have = [0, 0]));
      total += value[0] * have[1] + value[1] * have[0];
      have[0] += value[0];
      have[1] += value[1];
    }
    bag[v] = null;
  };
  for (let i = d; i < tubes.length; i++) join(tubes[i]);
  const out = new Array(d + 1);
  for (let day = d; day > 0; day--) {
    out[day] = total;
    join(tubes[day - 1]);
  }
  out[0] = total;
  return out;
}

const [n, m, d] = data;
const subject = data.slice(3, 3 + n);
const amount = data.slice(3 + n, 3 + 2 * n);
const tubes = [];
for (let i = 0; i < m; i++) tubes.push([data[3 + 2 * n + 2 * i], data[4 + 2 * n + 2 * i]]);
console.log(tallySlips(n, subject, amount, tubes, d).join(" "));
