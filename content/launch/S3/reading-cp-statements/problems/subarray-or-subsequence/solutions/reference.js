// Codes are at most 10^9, so plain numbers compare exactly.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++], m = data[pos++];
  const a = data.slice(pos, pos + n);
  const b = data.slice(pos + n, pos + n + m);
  pos += n + m;
  let isSub = false;
  for (let i = 0; i + m <= n && !isSub; i++) {
    let k = 0;
    while (k < m && a[i + k] === b[k]) k++;
    if (k === m) isSub = true;
  }
  let j = 0;
  if (!isSub) {
    for (const x of a) if (j < m && x === b[j]) j++;
  }
  out.push(isSub ? "SUBARRAY" : j === m ? "SUBSEQUENCE" : "NEITHER");
}
process.stdout.write(out.join("\n") + "\n");
