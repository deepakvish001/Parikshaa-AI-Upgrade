const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const k = Number(data[1]);
// last.get(v) = the index of the most recent scan of pass v, before the current one.
const last = new Map();
let answer = "NO";
for (let j = 0; j < n; j++) {
  const v = Number(data[2 + j]);
  const prev = last.get(v);
  if (prev !== undefined && j - prev <= k) {
    answer = "YES\n" + (prev + 1) + " " + (j + 1);
    break;
  }
  last.set(v, j);
}
process.stdout.write(answer + "\n");
