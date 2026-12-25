const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function smallestHeaviest(a, k) {
  let sum = 0, biggest = 0, second = 0;
  for (const size of a) {
    sum += size;
    if (size > biggest) {
      second = biggest;
      biggest = size;
    } else if (size > second) second = size;
  }
  let low = 0, high = sum - biggest - second;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let total = 0, top = 0, nextTop = 0, batches = 1;
    for (const size of a) {
      total += size;
      if (size > top) {
        nextTop = top;
        top = size;
      } else if (size > nextTop) nextTop = size;
      if (total - top - nextTop > mid) {
        batches++;
        total = top = size;
        nextTop = 0;
      }
    }
    if (batches <= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

console.log(String(smallestHeaviest(data.slice(2), data[1])));
