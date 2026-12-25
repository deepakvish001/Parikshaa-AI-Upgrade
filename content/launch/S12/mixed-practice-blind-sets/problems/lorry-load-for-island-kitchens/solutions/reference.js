const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Kitchen j can use crate i if bit j of c[i] is 1. Return the shortest length, or -1.
function shortestLoad(need, c) {
  const size = 1 << need.length;
  const want = new Array(size).fill(0);
  const have = new Array(size).fill(0);
  for (let group = 1; group < size; group++)
    for (let j = 0; j < need.length; j++)
      if ((group >> j) & 1) want[group] += need[j];
  let lacking = size - 1, best = -1, left = 0;
  for (let right = 0; right < c.length; right++) {
    for (let group = 1; group < size; group++)
      if (group & c[right]) {
        if (++have[group] === want[group]) lacking--;
      }
    while (lacking === 0) {
      const length = right - left + 1;
      if (best < 0 || length < best) best = length;
      for (let group = 1; group < size; group++)
        if (group & c[left]) {
          if (have[group] === want[group]) lacking++;
          have[group]--;
        }
      left++;
    }
  }
  return best;
}

const m = data[1];
console.log(String(shortestLoad(data.slice(2, 2 + m), data.slice(2 + m))));
