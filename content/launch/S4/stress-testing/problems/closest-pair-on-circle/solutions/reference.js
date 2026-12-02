const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], L = data[1];
// A typed array sorts numbers by value (a plain array's sort() would compare them as text).
const p = Float64Array.from(data.slice(2, 2 + n)).sort();
let ans = L;
for (let i = 1; i < n; i++) ans = Math.min(ans, p[i] - p[i - 1]);
ans = Math.min(ans, L - p[n - 1] + p[0]);
process.stdout.write(ans + "\n");
