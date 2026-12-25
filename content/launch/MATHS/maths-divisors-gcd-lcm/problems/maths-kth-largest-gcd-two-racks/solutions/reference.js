const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function kthLargest(a, b, ks) {
  let top = 1;
  for (const x of a) if (x > top) top = x;
  for (const y of b) if (y > top) top = y;
  const inA = new Int32Array(top + 1);
  const inB = new Int32Array(top + 1);
  for (const x of a) inA[x]++;
  for (const y of b) inB[y]++;
  const exact = new Float64Array(top + 1);
  const above = new Float64Array(top + 2);
  for (let d = top; d >= 1; d--) {
    let fromA = 0, fromB = 0, bigger = 0;
    for (let v = d; v <= top; v += d) {
      fromA += inA[v];
      fromB += inB[v];
      bigger += exact[v];
    }
    exact[d] = fromA * fromB - bigger;
    above[d] = above[d + 1] + exact[d];
  }
  return ks.map((k) => {
    let low = 1, high = top;
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      if (above[mid] >= k) low = mid;
      else high = mid - 1;
    }
    return low;
  });
}

const n = data[0], m = data[1];
const a = data.slice(3, 3 + n);
const b = data.slice(3 + n, 3 + n + m);
console.log(kthLargest(a, b, data.slice(3 + n + m)).join("\n"));
