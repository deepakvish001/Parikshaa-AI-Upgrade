const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// line is a string of '0' and '1'. Return the smallest cost.
function minSwaps(line) {
  const n = line.length;
  let wrong = 0;
  let best = n;
  for (let i = 0; i < 2 * n; i++) {
    if (line.charCodeAt(i % n) - 48 !== i % 2) wrong++;
    if (i >= n && line.charCodeAt(i - n) - 48 !== (i - n) % 2) wrong--;
    if (i >= n - 1) best = Math.min(best, wrong, n - wrong);
  }
  return best;
}

console.log(minSwaps(data[0]));
