const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// len[i] and price[i] for i = 0..n-1. Return the smallest total price or -1.
function cheapestString(n, K, T, len, price) {
  const low = Math.min(...len);
  const D = Math.max(...len) - low;
  T -= K * low; // from now on a rod counts only its metres above the shortest one
  if (T < 0 || T > K * D) return -1;
  const one = new Array(D + 1).fill(Infinity);
  for (let i = 0; i < n; i++) one[len[i] - low] = Math.min(one[len[i] - low], price[i]);
  const middleOf = (rods) => Number((BigInt(rods) * BigInt(T)) / BigInt(K));
  const R = D + 1; // best[j] is the price of `rods` rods with the total middle - R + j
  let best = new Float64Array(2 * R + 1).fill(Infinity);
  best[R] = 0;
  let rods = 0;
  for (const digit of K.toString(2)) {
    // two halves with the places i and t - i
    let grown = new Float64Array(2 * R + 1);
    let shift = middleOf(2 * rods) - 2 * middleOf(rods) + R;
    for (let j = 0; j <= 2 * R; j++) {
      const t = shift + j;
      let least = Infinity;
      for (let i = Math.max(0, t - 2 * R); 2 * i <= t; i++) {
        const v = best[i] + best[t - i];
        if (v < least) least = v;
      }
      grown[j] = least;
    }
    rods *= 2;
    if (digit === "1") {
      // the rod is x metres long: it comes from the place u - x
      best = grown;
      grown = new Float64Array(2 * R + 1);
      shift = middleOf(rods + 1) - middleOf(rods);
      for (let j = 0; j <= 2 * R; j++) {
        const u = shift + j;
        const last = Math.min(D, u);
        let least = Infinity;
        for (let x = Math.max(0, u - 2 * R); x <= last; x++) {
          const v = best[u - x] + one[x];
          if (v < least) least = v;
        }
        grown[j] = least;
      }
      rods++;
    }
    best = grown;
  }
  return best[R] < Infinity ? best[R] : -1;
}

const [n, K, T] = data;
const len = [];
const price = [];
for (let i = 0; i < n; i++) {
  len.push(data[3 + 2 * i]);
  price.push(data[4 + 2 * i]);
}
console.log(cheapestString(n, K, T, len, price));
