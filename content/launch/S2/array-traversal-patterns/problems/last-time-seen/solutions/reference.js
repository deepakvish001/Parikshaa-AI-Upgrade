const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Walk from the back: the first match we meet there is the last one in the list.
function lastPosition(a, x) {
  for (let i = a.length - 1; i >= 0; i--) {
    if (a[i] === x) return i + 1;
  }
  return -1;
}

const n = Number(data[0]);
const q = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
const out = [];
for (let k = 0; k < q; k++) out.push(lastPosition(a, Number(data[2 + n + k])));
process.stdout.write(out.join("\n") + "\n");
