const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MAXV = 100000;
const cnt = new Int32Array(MAXV + 1); // made once, starts full of zeros

// Return the code that appears most often in a (the smaller code on a tie).
// Use cnt, and before you return, set back to 0 only the boxes this day used.
function modeOf(a) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[pos]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos + 1 + i]);
  pos += 1 + n;
  out.push(String(modeOf(a)));
}
process.stdout.write(out.join("\n") + "\n");
