const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[pos++]);
  const s = data[pos++];
  // pre[c] = how many '1' are among the first c lights
  const pre = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + (s.charCodeAt(i) === 49 ? 1 : 0);
  const ones = pre[n];
  let best = n;
  // cut c: lights 0..c-1 must be 0, lights c..n-1 must be 1; c = 0 and c = n are allowed
  for (let c = 0; c <= n; c++) {
    const cost = pre[c] + (n - c) - (ones - pre[c]);
    if (cost < best) best = cost;
  }
  out.push(best);
}
process.stdout.write(out.join("\n") + "\n");
