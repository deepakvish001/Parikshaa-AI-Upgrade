const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p, w, d are indexed by place 2..n. Return the latest start, or -1.
function latestStart(n, p, w, d) {
  const kids = Array.from({ length: n + 1 }, () => []);
  const tour = new Array(n + 1).fill(0), latest = new Array(n + 1).fill(0);
  for (let v = n; v >= 1; v--) {
    let limit = v > 1 ? d[v] : 1e18, used = 0;
    kids[v].sort((a, b) => a[0] - b[0]);
    for (const [, c] of kids[v]) {
      limit = Math.min(limit, latest[c] - w[c] - used);
      used += tour[c] + 2 * w[c];
    }
    latest[v] = limit;
    tour[v] = used;
    if (v > 1) kids[p[v]].push([limit + w[v] + used, v]);
  }
  return Math.max(latest[1], -1);
}

const n = data[0];
const p = [0, 0], w = [0, 0], d = [0, 0];
for (let i = 1; i + 2 < data.length; i += 3) {
  p.push(data[i]);
  w.push(data[i + 1]);
  d.push(data[i + 2]);
}
console.log(String(latestStart(n, p, w, d)));
