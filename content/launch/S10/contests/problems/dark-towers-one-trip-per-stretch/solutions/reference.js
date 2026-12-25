const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// queries[k] = [1, i] or [2, l, r]; towers are numbered from 1.
function countTrips(lamps, queries) {
  const n = lamps.length;
  const dark = new Int32Array(n + 2);
  const tree = new Int32Array(n + 1);
  const mark = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) dark[i] = lamps[i - 1] === "1" ? 1 : 0;
  const total = (i) => {
    let s = 0;
    for (; i > 0; i &= i - 1) s += tree[i];
    return s;
  };
  const refresh = (i) => {
    if (i > n) return;
    const now = dark[i] && !dark[i - 1] ? 1 : 0;
    if (now === mark[i]) return;
    for (let j = i; j <= n; j += j & -j) tree[j] += now - mark[i];
    mark[i] = now;
  };
  for (let i = 1; i <= n; i++) refresh(i);
  const out = [];
  for (const query of queries) {
    if (query[0] === 1) {
      const i = query[1];
      dark[i] ^= 1;
      refresh(i);
      refresh(i + 1);
    } else {
      const [, l, r] = query;
      out.push(dark[l] + total(r) - total(l));
    }
  }
  return out;
}

const q = Number(data[1]);
const queries = [];
let at = 3;
for (let k = 0; k < q; k++) {
  const size = data[at] === "1" ? 2 : 3;
  queries.push(data.slice(at, at + size).map(Number));
  at += size;
}
console.log(countTrips(data[2], queries).join("\n"));
