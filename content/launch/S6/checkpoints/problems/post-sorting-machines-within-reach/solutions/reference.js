const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// up[i] for i = 2..n; busy and has are strings, character 0 is office 1.
function newMachines(n, r, up, busy, has) {
  const FAR = 1000000000;
  const wait = new Array(n + 1).fill(-FAR);
  const near = new Array(n + 1).fill(FAR);
  for (let i = 1; i <= n; i++) {
    if (busy[i - 1] === "1") wait[i] = 0;
    if (has[i - 1] === "1") near[i] = 0;
  }
  let total = 0;
  for (let v = n; v >= 1; v--) {
    if (wait[v] + near[v] <= r) wait[v] = -FAR;
    if (wait[v] === r || (v === 1 && wait[v] >= 0)) {
      total++;
      near[v] = 0;
      wait[v] = -FAR;
    }
    if (v > 1) {
      const p = up[v];
      wait[p] = Math.max(wait[p], wait[v] + 1);
      near[p] = Math.min(near[p], near[v] + 1);
    }
  }
  return total;
}

const n = Number(data[0]);
const r = Number(data[1]);
const up = [0, 0, ...data.slice(2, n + 1).map(Number)];
console.log(newMachines(n, r, up, data[n + 1], data[n + 2]));
