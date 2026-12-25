const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest swaps, or -1.
function minSwaps(n, front, back) {
  const INF = 1000000000;
  let keep = 0;
  let swapped = 1;
  for (let i = 1; i < n; i++) {
    let newKeep = INF;
    let newSwap = INF;
    if (front[i] > front[i - 1] && back[i] > back[i - 1]) {
      newKeep = keep;
      newSwap = swapped + 1;
    }
    if (front[i] > back[i - 1] && back[i] > front[i - 1]) {
      newKeep = Math.min(newKeep, swapped);
      newSwap = Math.min(newSwap, keep + 1);
    }
    keep = newKeep;
    swapped = newSwap;
  }
  const best = Math.min(keep, swapped);
  return best < INF ? best : -1;
}

const n = data[0];
console.log(minSwaps(n, data.slice(1, n + 1), data.slice(n + 1)));
