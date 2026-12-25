const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// log[i] is the house of entry i + 1. ls[j], rs[j] are 1-based.
function totalSpan(log, ls, rs) {
  const n = log.length;
  const tree = new Float64Array(n + 1);
  const total = (i) => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };
  const ending = Array.from({ length: n + 1 }, () => []);
  rs.forEach((r, j) => ending[r].push(j));
  const last = new Int32Array(100001);
  const answer = new Array(ls.length).fill(0);
  for (let r = 1; r <= n; r++) {
    const p = last[log[r - 1]];
    last[log[r - 1]] = r;
    if (p) {
      for (let i = p; i <= n; i += i & -i) tree[i] += r - p;
    }
    for (const j of ending[r]) answer[j] = total(r) - total(ls[j] - 1);
  }
  return answer;
}

const [n, q] = data;
const rest = data.slice(2 + n);
const ls = [];
const rs = [];
for (let i = 0; i < q; i++) {
  ls.push(rest[2 * i]);
  rs.push(rest[2 * i + 1]);
}
console.log(totalSpan(data.slice(2, 2 + n), ls, rs).join("\n"));
