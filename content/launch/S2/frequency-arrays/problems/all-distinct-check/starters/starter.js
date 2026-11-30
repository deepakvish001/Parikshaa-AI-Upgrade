const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MAXV = 1000;
const cnt = new Array(MAXV + 1).fill(0);

// Return true if all values of this round are different, else false.
// Leave every box of cnt at 0 again before you return.
function allDistinct(a) {
  // TODO: your code here
  return false;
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
