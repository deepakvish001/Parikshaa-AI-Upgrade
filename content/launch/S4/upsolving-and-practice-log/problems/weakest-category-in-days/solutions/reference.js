const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const names = ["misread", "edge-case", "overflow", "algorithm", "implementation", "time-limit"];
let pos = 0;
const n = data[pos++], q = data[pos++];
// pre[6 * i + k] = how many of the entries 1..i have category k + 1
const pre = new Int32Array((n + 1) * 6);
for (let i = 1; i <= n; i++) {
  const c = data[pos++];
  for (let k = 0; k < 6; k++) pre[6 * i + k] = pre[6 * (i - 1) + k];
  pre[6 * i + c - 1]++;
}
const out = [];
for (let t = 0; t < q; t++) {
  const l = data[pos++], r = data[pos++];
  let best = 0, bestCnt = -1;
  for (let k = 0; k < 6; k++) {
    const cnt = pre[6 * r + k] - pre[6 * (l - 1) + k];
    if (cnt > bestCnt) { bestCnt = cnt; best = k; }   // strict: ties keep the smaller
  }
  out.push(names[best] + " " + bestCnt);
}
process.stdout.write(out.join("\n") + "\n");
