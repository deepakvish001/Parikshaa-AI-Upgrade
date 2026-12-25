const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pack i: price[i] rupees for gram[i] grams; offer k: x[k] rupees for y[k] grams. Return [lower, equal] per offer.
function countCheaper(n, q, price, gram, x, y) {
  const packs = price.map((p, i) => [BigInt(p), BigInt(gram[i])]);
  packs.sort((a, b) => {
    const left = a[0] * b[1], right = b[0] * a[1];
    return left < right ? -1 : left > right ? 1 : 0;
  });
  const result = [];
  for (let k = 0; k < q; k++) {
    const money = BigInt(x[k]), weight = BigInt(y[k]);
    const first = (limit) => {
      let low = 0, high = n;
      while (low < high) {
        const mid = (low + high) >> 1;
        if (packs[mid][0] * weight - money * packs[mid][1] < limit) low = mid + 1;
        else high = mid;
      }
      return low;
    };
    const start = first(0n);
    result.push([start, first(1n) - start]);
  }
  return result;
}

const n = data[0], q = data[1];
const price = [], gram = [], x = [], y = [];
for (let i = 0; i < n; i++) {
  price.push(data[2 + 2 * i]);
  gram.push(data[3 + 2 * i]);
}
for (let k = 0; k < q; k++) {
  x.push(data[2 + 2 * n + 2 * k]);
  y.push(data[3 + 2 * n + 2 * k]);
}
console.log(countCheaper(n, q, price, gram, x, y).map((pair) => pair.join(" ")).join("\n"));
