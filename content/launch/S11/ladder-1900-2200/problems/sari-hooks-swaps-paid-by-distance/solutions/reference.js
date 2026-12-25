const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// home[i] (i = 1..n) is where the sari on hook i belongs. Return an array of [i, j] swaps.
function planSwaps(n, home) {
  const at = home.slice();
  const swaps = [];
  for (let target = n; target >= 1; target--) {
    let pos = at.indexOf(target);
    for (let j = pos + 1; j <= target; j++) {
      if (at[j] <= pos) {
        swaps.push([pos, j]);
        const t = at[pos];
        at[pos] = at[j];
        at[j] = t;
        pos = j;
      }
    }
  }
  return swaps;
}

const n = data[0];
const home = [0, ...data.slice(1)];
const swaps = planSwaps(n, home);
console.log([swaps.length, ...swaps.map((s) => s.join(" "))].join("\n"));
