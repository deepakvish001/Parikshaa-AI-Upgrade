const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the n heights from front to back, or [] when no line works.
function floatLine(n, m, k) {
  const need = k - n;
  const low = ((m - 1) * m) / 2;
  const high = ((m - 1) * (2 * n - m)) / 2;
  if (need < low || need > high) return [];
  const seen = [];
  for (let v = 1; v < m; v++) seen.push(v);
  let extra = need - low;
  for (let i = m - 2; extra > 0; i--) {
    const step = Math.min(extra, n - m);
    seen[i] += step;
    extra -= step;
  }
  seen.push(n);
  const chosen = new Uint8Array(n + 1);
  for (const v of seen) chosen[v] = 1;
  const line = [];
  let lowH = 1;
  for (const tall of seen) {
    line.push(tall);
    for (; lowH < tall; lowH++) {
      if (!chosen[lowH]) line.push(lowH);
    }
  }
  return line;
}

const [n, m, k] = data;
const line = floatLine(n, m, k);
console.log(line.length ? line.join(" ") : "-1");
