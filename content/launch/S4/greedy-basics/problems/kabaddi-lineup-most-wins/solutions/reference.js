const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const r = Int32Array.from(data.slice(1, 1 + n)).sort();          // our raiders, weakest first
const d = Int32Array.from(data.slice(1 + n, 1 + 2 * n)).sort();  // their defenders, weakest first
// d[0..wins-1] are beaten; each raider, weakest first, beats d[wins] if it is strictly stronger
let wins = 0;
for (let k = 0; k < n; k++) {
  if (wins < n && r[k] > d[wins]) wins++;
}
process.stdout.write(wins + "\n");
