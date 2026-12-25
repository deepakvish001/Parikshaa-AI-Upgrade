const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of neat moments.
function countMoments(n, order) {
  let largest = 0;
  let neat = 0;
  for (let step = 1; step <= n; step++) {
    largest = Math.max(largest, order[step - 1]);
    if (largest === step) neat++;
  }
  return neat;
}

console.log(countMoments(data[0], data.slice(1)));
