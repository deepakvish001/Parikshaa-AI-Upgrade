const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// return how many non-empty orders cost at most B when the costliest dish is free
function countOrders(n, B, price) {
  price = price.slice().sort((a, b) => a - b);
  const half = Math.floor(n / 2);
  let count = 0;
  const cheap = new Float64Array(1 << half);
  for (let i = 0; i < half; i++) {
    const m = 1 << i;
    for (let k = 0; k < m; k++) {
      if (cheap[k] <= B) count++;
      cheap[m + k] = cheap[k] + price[i];
    }
  }
  cheap.sort();
  const size = 1 << (n - half);
  const bill = new Float64Array(size);
  const total = new Float64Array(size);
  for (let i = 0; i < n - half; i++) {
    const m = 1 << i;
    for (let k = 0; k < m; k++) {
      bill[m + k] = total[k];
      total[m + k] = total[k] + price[half + i];
    }
  }
  for (let k = 1; k < size; k++) {
    const room = B - bill[k];
    let lo = 0;
    let hi = cheap.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cheap[mid] <= room) lo = mid + 1;
      else hi = mid;
    }
    count += lo;
  }
  return count;
}

const n = data[0];
const B = data[1];
console.log(String(countOrders(n, B, data.slice(2))));
