const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The first day k (counted from 1) with days i < j < k and a[i] < a[k] < a[j]; -1 if none.
// st holds possible peaks j (prices strictly fall from bottom to top);
// low[j] is the lowest price before day j.
function firstSettleDay(a) {
  const n = a.length;
  const low = new Int32Array(n);
  const st = new Int32Array(n);
  let top = -1;
  let lowest = 2147483647;
  for (let k = 0; k < n; k++) {
    while (top >= 0 && a[st[top]] <= a[k]) top--; // day k is a better peak from now on
    if (top >= 0 && low[st[top]] < a[k]) return k + 1;
    low[k] = lowest;
    st[++top] = k;
    if (a[k] < lowest) lowest = a[k];
  }
  return -1;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
  out.push(String(firstSettleDay(a)));
}
process.stdout.write(out.join("\n") + "\n");
