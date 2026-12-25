const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Arrays use places 1..n. Return the number of downward paths with total k.
function countPaths(val, lc, rc, k) {
  const seen = new Map([[0, 1]]);
  let found = 0;
  const st = [[1, 0]];
  while (st.length) {
    const [v, before] = st.pop();
    if (v < 0) {
      seen.set(before, seen.get(before) - 1);
      continue;
    }
    const s = before + val[v];
    found += seen.get(s - k) || 0;
    seen.set(s, (seen.get(s) || 0) + 1);
    st.push([-v, s]);
    if (rc[v]) st.push([rc[v], s]);
    if (lc[v]) st.push([lc[v], s]);
  }
  return found;
}

const n = data[0], k = data[1];
const val = [0], lc = [0], rc = [0];
for (let i = 0; i < n; i++) {
  val.push(data[3 * i + 2]);
  lc.push(data[3 * i + 3]);
  rc.push(data[3 * i + 4]);
}
console.log(countPaths(val, lc, rc, k));
