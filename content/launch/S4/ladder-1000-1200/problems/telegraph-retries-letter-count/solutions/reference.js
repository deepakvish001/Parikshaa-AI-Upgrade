const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]), m = Number(data[pos++]);
  const s = data[pos++];
  // stop[k] = how many failed tries stop exactly after letter k (1-based).
  const stop = new Int32Array(n + 1);
  for (let i = 0; i < m; i++) stop[Number(data[pos++])]++;
  // Letter k is tapped in the final try and in every failed try with p >= k. The totals stay
  // below 2^53, so plain numbers are exact.
  const total = new Array(26).fill(0);
  let run = 1;
  for (let k = n; k >= 1; k--) {
    run += stop[k];
    total[s.charCodeAt(k - 1) - 97] += run;
  }
  out.push(total.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
