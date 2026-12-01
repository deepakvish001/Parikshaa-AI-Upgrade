const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// Pass 1 (Boyer-Moore vote): a majority, if any, survives the cancelling.
let cand = 0, count = 0;
for (let i = 0; i < n; i++) {
  const x = Number(data[1 + i]);
  if (count === 0) {
    cand = x;
    count = 1;
  } else if (x === cand) {
    count++;
  } else {
    count--;
  }
}
// Pass 2 (verify): count the survivor's real votes.
let votes = 0;
for (let i = 0; i < n; i++) if (Number(data[1 + i]) === cand) votes++;
process.stdout.write((2 * votes > n ? cand : -1) + "\n");
