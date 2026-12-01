const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const c = data.slice(1, 1 + n);
// w = how many entries are kept so far; the kept entries are c[0..w-1]
let w = 0;
for (let i = 0; i < n; i++) {
  if (w < 2 || c[i] !== c[w - 2]) {
    c[w] = c[i];
    w++;
  }
}
process.stdout.write(w + "\n" + c.slice(0, w).join(" ") + "\n");
