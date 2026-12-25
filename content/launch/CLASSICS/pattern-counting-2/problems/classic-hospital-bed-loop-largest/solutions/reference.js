const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the bed that the patient of bed i moves to. Return the largest loop size.
function largestLoop(n, a) {
  const seen = new Uint8Array(n);
  let best = 0;
  for (let start = 0; start < n; start++) {
    let at = start;
    let size = 0;
    while (!seen[at]) {
      seen[at] = 1;
      size++;
      at = a[at];
    }
    if (size > best) best = size;
  }
  return best;
}

const n = data[0];
console.log(largestLoop(n, data.slice(1)));
