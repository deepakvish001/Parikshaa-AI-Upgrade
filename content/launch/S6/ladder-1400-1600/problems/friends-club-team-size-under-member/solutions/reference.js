const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the team size for each member in asked. All values stay below 2^53.
function teamSizes(n, asked) {
  return asked.map((k) => {
    let first = k;
    let last = k;
    let total = 0;
    while (first <= n) {
      total += Math.min(last, n) - first + 1;
      first = 2 * first;
      last = 2 * last + 1;
    }
    return total;
  });
}

console.log(teamSizes(data[0], data.slice(2)).join(" "));
