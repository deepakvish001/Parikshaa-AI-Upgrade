const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// How many copies of each word we can still cut out of the newspaper.
const have = new Map();
for (let i = 1; i <= n; i++) have.set(data[i], (have.get(data[i]) || 0) + 1);
const m = Number(data[n + 1]);
// Cut the headline words in order; the first word with no copy left is the missing one.
let answer = "YES";
for (let j = 0; j < m; j++) {
  const w = data[n + 2 + j];
  const left = have.get(w) || 0;
  if (left === 0) {
    answer = "NO " + w;
    break;
  }
  have.set(w, left - 1);
}
process.stdout.write(answer + "\n");
