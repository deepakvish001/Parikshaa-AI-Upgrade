const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// i and j are box numbers (0-based). a is the caller's array, so both changes reach it.
function swapAt(a, i, j) {
  const temp = a[i];
  a[i] = a[j];
  a[j] = temp;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const q = Number(data[1 + n]);
let pos = 2 + n;
for (let k = 0; k < q; k++) {
  const i = Number(data[pos]), j = Number(data[pos + 1]);
  pos += 2;
  swapAt(a, i - 1, j - 1);
}
process.stdout.write(a.join(" ") + "\n");
