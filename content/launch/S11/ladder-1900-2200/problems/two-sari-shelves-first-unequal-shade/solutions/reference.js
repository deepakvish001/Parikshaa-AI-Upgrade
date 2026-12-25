const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// checks[i] = [l1, r1, l2, r2], 1-based. Return [shade, difference] per check.
function firstMismatch(n, shade, checks) {
  const codes = [...new Set(shade)].sort((a, b) => a - b);
  const rank = new Map(codes.map((s, i) => [s, i]));
  let seed = 987654321;
  const weight = codes.map(() => {
    seed = (seed + 0x6d2b79f5) | 0;
    let z = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    z = (z + Math.imul(z ^ (z >>> 7), 61 | z)) ^ z;
    return (z ^ (z >>> 14)) >>> 0;
  });
  const cap = n * 18 + 2;
  const left = new Int32Array(cap), right = new Int32Array(cap), count = new Int32Array(cap);
  const mix = new Float64Array(cap), roots = new Int32Array(n + 1);
  let used = 1;
  const top = codes.length - 1;
  for (let i = 0; i < n; i++) {
    const at = rank.get(shade[i]);
    let old = roots[i], lo = 0, hi = top;
    roots[i + 1] = used;
    for (;;) {
      const node = used++;
      count[node] = count[old] + 1;
      mix[node] = mix[old] + weight[at];
      if (lo === hi) break;
      const mid = (lo + hi) >> 1;
      if (at <= mid) {
        left[node] = used;
        right[node] = right[old];
        old = left[old];
        hi = mid;
      } else {
        left[node] = left[old];
        right[node] = used;
        old = right[old];
        lo = mid + 1;
      }
    }
  }
  return checks.map(([l1, r1, l2, r2]) => {
    let a = roots[l1 - 1], b = roots[r1], c = roots[l2 - 1], d = roots[r2];
    if (mix[b] - mix[a] === mix[d] - mix[c]) return [0, 0];
    let lo = 0, hi = top;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (mix[left[b]] - mix[left[a]] !== mix[left[d]] - mix[left[c]]) {
        a = left[a]; b = left[b]; c = left[c]; d = left[d]; hi = mid;
      } else {
        a = right[a]; b = right[b]; c = right[c]; d = right[d]; lo = mid + 1;
      }
    }
    return [codes[lo], count[b] - count[a] - count[d] + count[c]];
  });
}

const [n, q] = data;
const shade = data.slice(2, n + 2);
const checks = [];
for (let i = 0; i < q; i++) checks.push(data.slice(n + 2 + 4 * i, n + 6 + 4 * i));
console.log(firstMismatch(n, shade, checks).map((p) => p.join(" ")).join("\n"));
