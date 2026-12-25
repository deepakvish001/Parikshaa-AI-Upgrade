const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest OR of the k team codes.
function smallestBoard(k, a) {
  let answer = 0;
  for (const value of a) answer |= value;
  for (let bit = 29; bit >= 0; bit--) {
    if (!((answer >> bit) & 1)) continue;
    const limit = answer & ~(1 << bit);
    let prefix = 0;
    let places = 0;
    for (const value of a) {
      prefix ^= value;
      if ((prefix & ~limit) === 0) places++;
    }
    if (places >= k && (prefix & ~limit) === 0) answer = limit;
  }
  return answer;
}

console.log(smallestBoard(data[1], data.slice(2, 2 + data[0])));
