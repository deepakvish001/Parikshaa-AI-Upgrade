const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// value[i] and parent[i] belong to plot i (parent[1] is 0). Return the plots that stay, in increasing order.
function worthPlots(n, limit, value, parent) {
  const total = new Array(n + 1).fill(0);
  total[1] = value[1];
  const leads = new Uint8Array(n + 1);
  for (let plot = 2; plot <= n; plot++) {
    total[plot] = total[parent[plot]] + value[plot];
    leads[parent[plot]] = 1;
  }
  const best = total.map((sum, plot) => (leads[plot] ? -Infinity : sum));
  for (let plot = n; plot > 1; plot--) {
    best[parent[plot]] = Math.max(best[parent[plot]], best[plot]);
  }
  const kept = [];
  for (let plot = 1; plot <= n; plot++) if (best[plot] >= limit) kept.push(plot);
  return kept;
}

const n = data[0];
const limit = data[1];
const value = [0, ...data.slice(2, n + 2)];
const parent = [0, 0, ...data.slice(n + 2)];
const kept = worthPlots(n, limit, value, parent);
console.log(kept.length);
if (kept.length) console.log(kept.join(" "));
