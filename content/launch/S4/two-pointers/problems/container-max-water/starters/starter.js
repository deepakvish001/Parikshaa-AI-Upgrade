const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const h = data.slice(1, 1 + n);   // h[0..n-1]: pole 1 is h[0]
let best = 0;
// TODO: find the largest (r - l) * min(h[l], h[r]) over all pairs l < r
process.stdout.write(String(best) + "\n");
