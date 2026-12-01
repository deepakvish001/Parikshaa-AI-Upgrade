const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), m = Number(data[1]);
const a = new Array(n), b = new Array(m);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
for (let j = 0; j < m; j++) b[j] = Number(data[2 + n + j]);
// i walks sheet A, j walks sheet B. The smaller of a[i] and b[j] cannot appear on the other
// sheet any more, so that pointer moves on.
let i = 0, j = 0;
const common = [];
while (i < n && j < m) {
  if (a[i] < b[j]) {
    i++;
  } else if (a[i] > b[j]) {
    j++;
  } else {
    common.push(a[i]);
    i++;
    j++;
  }
}
process.stdout.write([common.length].concat(common).join(" ") + "\n");
