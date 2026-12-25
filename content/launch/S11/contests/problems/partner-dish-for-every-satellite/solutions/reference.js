const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w[0..m-1], a[0..n-1]. Return [score, count] for each satellite.
function partners(m, w, a) {
  const size = 1 << m;
  const best = new Float64Array(size).fill(-1e18);
  const ways = new Int32Array(size);
  for (const x of a) {
    best[x] = 0;
    ways[x]++;
  }
  for (let b = 0; b < m; b++) {
    const bit = 1 << b;
    for (let start = 0; start < size; start += 2 * bit) {
      for (let lo = start; lo < start + bit; lo++) {
        const hi = lo + bit;
        const v0 = best[lo];
        const v1 = best[hi];
        const c0 = ways[lo];
        const c1 = ways[hi];
        if (v0 < v1) {
          best[lo] = v1;
          ways[lo] = c1;
        } else if (v0 === v1) {
          ways[lo] = c0 + c1;
        }
        const gain = v1 + w[b];
        best[hi] = Math.max(gain, v0);
        ways[hi] = (gain >= v0 ? c1 : 0) + (v0 >= gain ? c0 : 0);
      }
    }
  }
  return a.map((x) => {
    const want = size - 1 - x;
    let own = 0;
    for (let b = 0; b < m; b++) if ((x >> b) & 1) own += w[b];
    return [own + best[want], ways[want] - (best[want] === 0 ? 1 : 0)];
  });
}

const m = data[1];
const answer = partners(m, data.slice(2, 2 + m), data.slice(2 + m));
console.log(answer.map((row) => row.join(" ")).join("\n"));
