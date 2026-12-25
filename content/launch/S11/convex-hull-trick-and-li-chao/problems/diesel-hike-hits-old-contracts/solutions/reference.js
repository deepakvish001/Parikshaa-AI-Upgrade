const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// kind, x, y are arrays of numbers. Return the answers of the type 3 events (BigInt).
function cheapestQuotes(q, kind, x, y) {
  const xs = [...new Set(x.filter((_, i) => kind[i] === 3))].sort((a, b) => a - b);
  const big = xs.map((v) => BigInt(v));
  const size = xs.length;
  const place = new Map(xs.map((h, i) => [h, i]));
  const slope = new Array(4 * size).fill(0n);
  const base = new Array(4 * size).fill(null);
  let addRate = 0n;
  let addFee = 0n;
  const out = [];
  for (let i = 0; i < q; i++) {
    if (kind[i] === 1) {
      let m = BigInt(y[i]) - addRate;
      let c = BigInt(x[i]) - addFee;
      let node = 1;
      let lo = 0;
      let hi = size - 1;
      while (true) {
        if (base[node] === null) {
          slope[node] = m;
          base[node] = c;
          break;
        }
        const mid = (lo + hi) >> 1;
        if (m * big[mid] + c < slope[node] * big[mid] + base[node]) {
          [m, slope[node]] = [slope[node], m];
          [c, base[node]] = [base[node], c];
        }
        if (lo === hi) break;
        if (m * big[lo] + c < slope[node] * big[lo] + base[node]) {
          node = 2 * node;
          hi = mid;
        } else {
          node = 2 * node + 1;
          lo = mid + 1;
        }
      }
    } else if (kind[i] === 2) {
      addRate += BigInt(x[i]);
      addFee += BigInt(y[i]);
    } else {
      const at = place.get(x[i]);
      const h = big[at];
      let node = 1;
      let lo = 0;
      let hi = size - 1;
      let best = null;
      while (base[node] !== null) {
        const value = slope[node] * h + base[node];
        if (best === null || value < best) best = value;
        if (lo === hi) break;
        const mid = (lo + hi) >> 1;
        if (at <= mid) {
          node = 2 * node;
          hi = mid;
        } else {
          node = 2 * node + 1;
          lo = mid + 1;
        }
      }
      out.push(best === null ? -1n : best + addRate * h + addFee);
    }
  }
  return out;
}

const q = data[0];
const kind = [];
const x = [];
const y = [];
let p = 1;
for (let i = 0; i < q; i++) {
  kind.push(data[p++]);
  x.push(data[p++]);
  y.push(kind[i] !== 3 ? data[p++] : 0);
}
console.log(cheapestQuotes(q, kind, x, y).join("\n"));
