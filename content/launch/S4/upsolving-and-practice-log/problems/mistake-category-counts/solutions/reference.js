const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
// The fixed order of the categories: it breaks ties between equal counts.
const CATS = ["misread", "edge-case", "overflow", "algorithm", "typo"];
const n = Number(data[0]);
const cnt = [0, 0, 0, 0, 0];
let bestDay = 0, latest = "";
for (let k = 0; k < n; k++) {
  const day = Number(data[1 + 3 * k]);
  const cat = data[3 + 3 * k];
  if (day >= bestDay) { // on the same day, the later line is the more recent one
    bestDay = day;
    latest = cat;
  }
  cnt[CATS.indexOf(cat)]++;
}
const order = [0, 1, 2, 3, 4].sort((a, b) => (cnt[b] - cnt[a]) || (a - b));
const out = [];
for (const c of order) if (cnt[c] > 0) out.push(CATS[c] + " " + cnt[c]);
out.push(latest);
process.stdout.write(out.join("\n") + "\n");
