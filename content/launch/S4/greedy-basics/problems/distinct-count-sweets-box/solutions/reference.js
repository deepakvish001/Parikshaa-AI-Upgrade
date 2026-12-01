const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const c = Float64Array.from(data.slice(1, 1 + n)).sort().reverse();   // numeric sort, then the biggest first
// The total removed stays below 2^53, so a plain Number holds it exactly.
let allowed = c[0];
let removed = 0;
for (let i = 0; i < n; i++) {
  const keep = Math.min(c[i], allowed);
  removed += c[i] - keep;
  allowed = Math.max(0, keep - 1);
}
process.stdout.write(removed + "\n");
