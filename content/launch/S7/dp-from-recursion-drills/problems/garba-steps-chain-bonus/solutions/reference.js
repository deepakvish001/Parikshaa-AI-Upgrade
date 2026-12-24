const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function bestScore(a, b, k) {
  const m = b.length;
  let best = new Int32Array(m + 1);
  let end = new Int32Array(m + 1);
  for (const ch of a) {
    const nextBest = new Int32Array(m + 1);
    const nextEnd = new Int32Array(m + 1);
    for (let j = 1; j <= m; j++) {
      let top = Math.max(best[j], nextBest[j - 1]);
      if (ch === b[j - 1]) {
        let here = best[j - 1] + 1;
        if (end[j - 1] > 0) here = Math.max(here, end[j - 1] + 1 + k);
        nextEnd[j] = here;
        top = Math.max(top, here);
      }
      nextBest[j] = top;
    }
    best = nextBest;
    end = nextEnd;
  }
  return best[m];
}

console.log(bestScore(data[0], data[1], Number(data[2])));
