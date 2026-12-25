const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function smallestHeaviest(a, k) {
  let sum = 0, biggest = 0;
  for (const size of a) {
    sum += size;
    biggest = Math.max(biggest, size);
  }
  let low = 0, high = sum - biggest;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let total = 0, top = 0, batches = 1;
    for (const size of a) {
      total += size;
      if (size > top) top = size;
      if (total - top > mid) {
        batches++;
        total = top = size;
      }
    }
    if (batches <= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

console.log(String(smallestHeaviest(data.slice(2), data[1])));
