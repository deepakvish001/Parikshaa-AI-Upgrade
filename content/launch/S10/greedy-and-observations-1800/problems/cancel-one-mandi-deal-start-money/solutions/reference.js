const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Deals are indexed from 0. Return the smallest starting money, at most one deal cancelled.
function leastStart(need, gain) {
  const n = need.length;
  const group = (i) => (gain[i] < 0 ? 1 : 0);
  const key = (i) => (gain[i] < 0 ? -need[i] - gain[i] : need[i]);
  const order = need.map((_, i) => i).sort((x, y) => group(x) - group(y) || key(x) - key(y));
  const wants = new Array(n);
  const later = new Array(n + 1).fill(-Infinity);
  let money = 0;
  for (let j = 0; j < n; j++) {
    wants[j] = need[order[j]] - money;
    money += gain[order[j]];
  }
  for (let j = n - 1; j >= 0; j--) later[j] = Math.max(later[j + 1], wants[j]);
  let best = Math.max(0, later[0]);
  let before = 0;
  for (let j = 0; j < n; j++) {
    best = Math.min(best, Math.max(before, later[j + 1] + gain[order[j]]));
    before = Math.max(before, wants[j]);
  }
  return best;
}

const n = data[0];
const need = [];
const gain = [];
for (let i = 0; i < n; i++) {
  need.push(data[1 + 2 * i]);
  gain.push(data[2 + 2 * i]);
}
console.log(String(leastStart(need, gain)));
