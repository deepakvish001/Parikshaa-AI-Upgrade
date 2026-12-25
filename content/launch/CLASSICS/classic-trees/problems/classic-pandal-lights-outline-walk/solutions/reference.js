const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Arrays use places 1..n. Return the lamp numbers on the outline.
function treeOutline(val, lc, rc) {
  const leaf = (v) => !lc[v] && !rc[v];
  const out = [val[1]];
  if (leaf(1)) return out;
  for (let v = lc[1]; v && !leaf(v); v = lc[v] || rc[v]) out.push(val[v]);
  const st = [1];
  while (st.length) {
    const v = st.pop();
    if (leaf(v)) {
      out.push(val[v]);
      continue;
    }
    if (rc[v]) st.push(rc[v]);
    if (lc[v]) st.push(lc[v]);
  }
  const side = [];
  for (let v = rc[1]; v && !leaf(v); v = rc[v] || lc[v]) side.push(val[v]);
  while (side.length) out.push(side.pop());
  return out;
}

const n = data[0];
const val = [0], lc = [0], rc = [0];
for (let i = 0; i < n; i++) {
  val.push(data[3 * i + 1]);
  lc.push(data[3 * i + 2]);
  rc.push(data[3 * i + 3]);
}
console.log(treeOutline(val, lc, rc).join(" "));
