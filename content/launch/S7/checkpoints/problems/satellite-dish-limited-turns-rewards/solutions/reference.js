const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mostData(k, g) {
  let cur = [], later = [];
  for (let u = 0; u <= k; u++) {
    cur.push([-Infinity, -Infinity, -Infinity]);
    later.push([0, 0, 0]);
  }
  cur[0][0] = 0;
  for (const hour of g) {
    for (let used = 0; used <= k; used++)
      for (let p = 0; p < 3; p++) {
        let top = -Infinity;
        for (let q = 0; q < 3; q++) {
          const before = used - Math.abs(p - q);
          if (before >= 0) top = Math.max(top, cur[before][q] + hour[p]);
        }
        later[used][p] = top;
      }
    [cur, later] = [later, cur];
  }
  let best = -Infinity;
  for (const row of cur) for (const v of row) best = Math.max(best, v);
  return best;
}

const n = data[0], k = data[1];
const g = [];
for (let i = 0; i < n; i++) g.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(String(mostData(k, g)));
