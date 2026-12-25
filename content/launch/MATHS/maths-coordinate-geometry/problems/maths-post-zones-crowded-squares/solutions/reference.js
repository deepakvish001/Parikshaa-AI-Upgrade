const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// zones[i] is [x1, y1, x2, y2]. Return [crowded area, largest depth].
function crowdedArea(n, k, zones) {
  const S = 1001;
  const diff = new Int32Array(S * S);
  for (const [x1, y1, x2, y2] of zones) {
    diff[y1 * S + x1]++;
    diff[y1 * S + x2]--;
    diff[y2 * S + x1]--;
    diff[y2 * S + x2]++;
  }
  let area = 0, deepest = 0;
  for (let y = 0; y < S; y++)
    for (let x = 1; x < S; x++) diff[y * S + x] += diff[y * S + x - 1];
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const at = y * S + x;
      if (y > 0) diff[at] += diff[at - S];
      if (diff[at] >= k) area++;
      if (diff[at] > deepest) deepest = diff[at];
    }
  }
  return [area, deepest];
}

const n = data[0], k = data[1];
const zones = [];
for (let i = 0; i < n; i++) zones.push(data.slice(2 + 4 * i, 6 + 4 * i));
console.log(crowdedArea(n, k, zones).join(" "));
