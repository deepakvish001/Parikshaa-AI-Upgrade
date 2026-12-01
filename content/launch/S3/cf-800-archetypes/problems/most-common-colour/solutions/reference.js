// Sort numerically (not as text), then count each run of equal colours.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const c = new Int32Array(n);
  for (let i = 0; i < n; i++) c[i] = Number(data[pos++]);
  c.sort();
  let top = 0, ways = 0, run = 0;
  for (let i = 0; i < n; i++) {
    run++;
    if (i + 1 === n || c[i + 1] !== c[i]) {
      if (run > top) { top = run; ways = 1; }
      else if (run === top) ways++;
      run = 0;
    }
  }
  out.push((n - top) + " " + ways);
}
process.stdout.write(out.join("\n") + "\n");
