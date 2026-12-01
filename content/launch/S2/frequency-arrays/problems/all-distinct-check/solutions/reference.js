const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MAXV = 1000;
const cnt = new Array(MAXV + 1).fill(0);

// Count the values of this round. A box that reaches 2 means a repeat.
// Before returning, set back to 0 only the boxes this round used.
function allDistinct(a) {
  let ok = true;
  for (let i = 0; i < a.length; i++) {
    const x = a[i];
    cnt[x]++;
    if (cnt[x] === 2) ok = false;
  }
  for (const x of a) cnt[x] = 0;
  return ok;
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[pos]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos + 1 + i]);
  pos += 1 + n;
  out.push(allDistinct(a) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
