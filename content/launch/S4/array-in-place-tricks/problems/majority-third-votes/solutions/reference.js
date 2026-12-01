const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const votes = data.slice(1, 1 + n);
// Pass 1: Boyer-Moore with 2 candidates. Ids are at least 1, so 0 means "no candidate yet".
let c1 = 0, k1 = 0, c2 = 0, k2 = 0;
for (const x of votes) {
  if (x === c1) k1++;
  else if (x === c2) k2++;
  else if (k1 === 0) { c1 = x; k1 = 1; }
  else if (k2 === 0) { c2 = x; k2 = 1; }
  else { k1--; k2--; }
}
// Pass 2: count the real votes of each candidate and keep those with more than n / 3.
const winners = [];
for (const c of [c1, c2]) {
  if (c === 0) continue;
  let real = 0;
  for (const x of votes) if (x === c) real++;
  if (3 * real > n) winners.push(c);
}
winners.sort((a, b) => a - b);
process.stdout.write((winners.length ? winners.join(" ") : "-1") + "\n");
