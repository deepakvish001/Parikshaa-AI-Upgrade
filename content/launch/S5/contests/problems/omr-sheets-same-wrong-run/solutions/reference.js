const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// key, a and b are strings of length q. Return [matches, first, last].
function longestRun(q, key, a, b) {
  let best = [0, 0, 0];
  let count = 0;
  let first = 0;
  for (let i = 0; i < q; i++) {
    if (a[i] === "-" || b[i] === "-") continue;
    if (a[i] === b[i] && a[i] !== key[i]) {
      if (count === 0) first = i + 1;
      count++;
      if (count > best[0]) best = [count, first, i + 1];
    } else {
      count = 0;
    }
  }
  return best;
}

console.log(longestRun(Number(data[0]), data[1], data[2], data[3]).join(" "));
