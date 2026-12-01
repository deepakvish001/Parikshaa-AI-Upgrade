const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const a = new Array(n);
  let best = Infinity;
  for (let i = 0; i < n; i++) {
    a[i] = Number(data[pos++]);
    if (a[i] < best) best = a[i];
  }
  let lo = 0, hi = 0, left = 0;
  for (const x of a) {
    if (x !== best) {
      if (left === 0 || x < lo) lo = x;
      if (left === 0 || x > hi) hi = x;
      left++;
    }
  }
  // Nobody left (n = 1, or every time equal): the gap does not exist.
  out.push(left > 0 ? String(hi - lo) : "-1");
}
process.stdout.write(out.join("\n") + "\n");
