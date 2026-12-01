const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  // Each kind (even, odd) keeps its order forever, so both must already be sorted.
  let lastEven = 0, lastOdd = 0, ok = true;
  for (let i = 0; i < n; i++) {
    const x = Number(data[pos++]);
    if (x % 2 === 0) {
      if (x < lastEven) ok = false;
      lastEven = x;
    } else {
      if (x < lastOdd) ok = false;
      lastOdd = x;
    }
  }
  out.push(ok ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
