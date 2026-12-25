const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// c[i] is the bit mask of crate i. Return the number of good runs.
function countRuns(c, b, k) {
  const have = new Int32Array(b);
  const last = new Int32Array(b).fill(-1);
  let low = 0;
  let good = 0;
  for (let r = 0; r < c.length; r++) {
    let over = false;
    for (let j = 0; j < b; j++) {
      if ((c[r] >> j) & 1) {
        have[j]++;
        last[j] = r;
        if (have[j] > k) over = true;
      }
    }
    while (over) {
      const gone = c[low++];
      over = false;
      for (let j = 0; j < b; j++) {
        have[j] -= (gone >> j) & 1;
        if (have[j] > k) over = true;
      }
    }
    let high = r;
    for (let j = 0; j < b; j++) high = Math.min(high, last[j]);
    good += Math.max(0, high - low + 1);
  }
  return good;
}

console.log(String(countRuns(data.slice(3), data[1], data[2])));
