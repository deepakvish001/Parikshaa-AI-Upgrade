const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a, b: arrays of [minutes, cut-off] for the two trucks. Return the earliest finish, or -1.
function cleanFinish(s, a, b) {
  const never = 1000000000;
  const m = b.length;
  const onion = new Array(m + 1).fill(never);
  const potato = new Array(m + 1).fill(never);
  for (let i = 0; i <= a.length; i++) {
    for (let j = 0; j <= m; j++) {
      let first = never;
      let second = never;
      if (i === 0 && j === 0) first = second = 0;
      if (i > 0) {
        first = Math.min(onion[j], potato[j] + s) + a[i - 1][0];
        if (first > a[i - 1][1]) first = never;
      }
      if (j > 0) {
        second = Math.min(potato[j - 1], onion[j - 1] + s) + b[j - 1][0];
        if (second > b[j - 1][1]) second = never;
      }
      onion[j] = first;
      potato[j] = second;
    }
  }
  const best = Math.min(onion[m], potato[m]);
  return best >= never ? -1 : best;
}

const [n, m, s] = data;
const pairs = (start, len) => Array.from({ length: len }, (_, i) => [data[start + i], data[start + len + i]]);
console.log(cleanFinish(s, pairs(3, n), pairs(3 + 2 * n, m)));
