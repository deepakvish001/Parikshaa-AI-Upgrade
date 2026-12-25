const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function longestSumRun(scores) {
  const n = scores.length;
  const length = new Int16Array(n * n);
  let best = 0;
  for (let k = 2; k < n; k++) {
    let i = 0;
    let j = k - 1;
    const target = scores[k];
    while (i < j) {
      const total = scores[i] + scores[j];
      if (total < target) i++;
      else if (total > target) j--;
      else {
        const size = Math.max(length[i * n + j], 2) + 1;
        length[j * n + k] = size;
        if (size > best) best = size;
        i++;
        j--;
      }
    }
  }
  return best;
}

console.log(longestSumRun(data.slice(1)));
