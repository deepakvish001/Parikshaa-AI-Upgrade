const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// asked is the list of x. Return the team sizes in order. All values fit exactly in a number.
function teamSizes(n, asked) {
  return asked.map((x) => {
    let first = x, last = x, total = 0;
    while (first <= n) {
      total += Math.min(last, n) - first + 1;
      first = 2 * first;
      last = 2 * last + 1;
    }
    return total;
  });
}

console.log(teamSizes(data[0], data.slice(2, 2 + data[1])).join("\n"));
