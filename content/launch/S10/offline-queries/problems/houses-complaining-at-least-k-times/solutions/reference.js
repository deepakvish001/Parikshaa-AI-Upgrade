const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// log[i] is the house of entry i + 1. ls[j], rs[j] are 1-based.
function repeatHouses(log, k, ls, rs) {
  const n = log.length;
  const tree = new Int32Array(n + 1);
  const add = (i, v) => {
    for (; i <= n; i += i & -i) tree[i] += v;
  };
  const total = (i) => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };
  const ending = Array.from({ length: n + 1 }, () => []);
  rs.forEach((r, j) => ending[r].push(j));
  const where = new Map();
  const answer = new Array(ls.length).fill(0);
  for (let r = 1; r <= n; r++) {
    if (!where.has(log[r - 1])) where.set(log[r - 1], []);
    const spots = where.get(log[r - 1]);
    spots.push(r);
    const m = spots.length;
    if (m >= k) add(spots[m - k], 1);
    if (m > k) add(spots[m - k - 1], -1);
    for (const j of ending[r]) answer[j] = total(r) - total(ls[j] - 1);
  }
  return answer;
}

const [n, q, k] = data;
const rest = data.slice(3 + n);
const ls = [];
const rs = [];
for (let i = 0; i < q; i++) {
  ls.push(rest[2 * i]);
  rs.push(rest[2 * i + 1]);
}
console.log(repeatHouses(data.slice(3, 3 + n), k, ls, rs).join("\n"));
