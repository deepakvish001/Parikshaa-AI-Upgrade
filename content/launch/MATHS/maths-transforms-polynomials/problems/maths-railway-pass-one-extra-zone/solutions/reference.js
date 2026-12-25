const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return m + 1 pairs [best value, number of passes].
function bestPasses(m, zones, fare) {
  const size = 1 << m;
  const none = new Float64Array(size), one = new Float64Array(size);
  for (let i = 0; i < zones.length; i++) none[zones[i]] += fare[i];
  for (let bit = 1; bit < size; bit *= 2)
    for (let s = 0; s < size; s++)
      if (!(s & bit)) {
        const t = s | bit;
        one[t] += one[s];
        one[s] += none[t];
        none[t] += none[s];
      }
  const res = Array.from({ length: m + 1 }, () => [-1, 0]);
  for (let chosen = 0; chosen < size; chosen++) {
    let d = 0;
    for (let x = chosen; x; x &= x - 1) d++;
    const value = none[chosen] + one[chosen];
    if (value > res[d][0]) res[d] = [value, 0];
    if (value === res[d][0]) res[d][1]++;
  }
  return res;
}

const m = data[0], n = data[1];
const zones = [], fare = [];
for (let i = 0; i < n; i++) {
  zones.push(data[2 + 2 * i]);
  fare.push(data[3 + 2 * i]);
}
console.log(bestPasses(m, zones, fare).map((row) => row.join(" ")).join("\n"));
