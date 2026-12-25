const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of runs whose OR equals their length.
function matchingGroups(a) {
  let groups = [];
  let total = 0;
  for (let r = 0; r < a.length; r++) {
    const fresh = [[a[r], r, r]];
    for (const [old, low, high] of groups) {
      const value = old | a[r];
      if (fresh[fresh.length - 1][0] === value) fresh[fresh.length - 1][1] = low;
      else fresh.push([value, low, high]);
    }
    groups = fresh;
    for (const [value, low, high] of groups) {
      const start = r + 1 - value;
      if (low <= start && start <= high) total++;
    }
  }
  return total;
}

console.log(String(matchingGroups(data.slice(1))));
