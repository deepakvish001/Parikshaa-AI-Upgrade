const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function canReach(jars, target) {
  const best = [0, 0, 0];
  for (const jar of jars) {
    if (jar[0] > target[0] || jar[1] > target[1] || jar[2] > target[2]) continue;
    for (let k = 0; k < 3; k++) best[k] = Math.max(best[k], jar[k]);
  }
  return best[0] === target[0] && best[1] === target[1] && best[2] === target[2];
}

const jars = [];
for (let i = 0; i < data[0]; i++) jars.push(data.slice(4 + 3 * i, 7 + 3 * i));
console.log(canReach(jars, data.slice(1, 4)) ? "YES" : "NO");
