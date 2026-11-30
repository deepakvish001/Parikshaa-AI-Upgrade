// 1 counting array for the whole run; each case sets back to 0 only the slots it used.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const cnt = new Int32Array(1000001);
let t = data[0];
let pos = 1;
const out = [];
while (t-- > 0) {
  const n = data[pos++];
  let bestId = 0;
  let bestCnt = 0;
  for (let i = 0; i < n; i++) {
    const v = data[pos + i];
    cnt[v]++;
    if (cnt[v] > bestCnt || (cnt[v] === bestCnt && v < bestId)) {
      bestId = v;
      bestCnt = cnt[v];
    }
  }
  out.push(bestId + " " + bestCnt);
  for (let i = 0; i < n; i++) cnt[data[pos + i]] = 0;
  pos += n;
}
process.stdout.write(out.join("\n") + "\n");
