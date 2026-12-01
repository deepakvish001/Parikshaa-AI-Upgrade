// Every placement with top in 0..n-k and left in 0..m-k; only the stencil cells that
// are not '?' are checked, and the check stops at the first mismatch.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const m = Number(data[1]);
const k = Number(data[2]);
const g = [];
for (let r = 0; r < n; r++) {
  const s = data[3 + r];
  const row = new Uint8Array(m);
  for (let c = 0; c < m; c++) row[c] = s.charCodeAt(c);
  g.push(row);
}
const ci = [];
const cj = [];
const cv = [];
for (let i = 0; i < k; i++) {
  const s = data[3 + n + i];
  for (let j = 0; j < k; j++) {
    if (s[j] !== "?") {
      ci.push(i);
      cj.push(j);
      cv.push(s.charCodeAt(j));
    }
  }
}
const cells = ci.length;
function fits(top, left) {
  for (let t = 0; t < cells; t++) {
    if (g[top + ci[t]][left + cj[t]] !== cv[t]) return false;
  }
  return true;
}
let count = 0;
for (let top = 0; top + k <= n; top++) {
  for (let left = 0; left + k <= m; left++) if (fits(top, left)) count++;
}
process.stdout.write(count + "\n");
