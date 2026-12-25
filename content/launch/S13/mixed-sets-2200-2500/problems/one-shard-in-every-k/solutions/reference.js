const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function commonKinds(n, k, a) {
  const places = Array.from({ length: n + 1 }, () => []);
  a.forEach((kind, i) => places[kind].push(i + 1));
  const seen = new Int32Array(n * k + 2); // seen[n + v]: how many earlier prefix sums are v
  let total = 0;
  for (let kind = 1; kind <= n; kind++) {
    const spots = places[kind], m = spots.length;
    const left = new Array(m).fill(0), right = new Array(m).fill(0);
    for (let t = 0, reach = 0; t < m; t++) right[t] = reach = Math.max(spots[t], reach + 1) + k - 1;
    for (let t = m - 1, reach = n + 1; t >= 0; t--) {
      reach = Math.min(spots[t], reach - 1) - (k - 1);
      left[t] = reach - 1;
    }
    for (let t = 0; t < m; ) {
      const lo = Math.max(1, left[t]);
      let hi = right[t];
      for (t++; t < m && left[t] <= hi; t++) hi = right[t];
      hi = Math.min(hi, n);
      let at = n, low = n, high = n;
      let below = 1, part = 0; // below: earlier sums that are not larger than this one
      seen[at] = 1;
      for (let i = lo; i <= hi; i++) {
        if (a[i - 1] === kind) {
          for (let step = 1; step < k; step++) below += seen[++at];
          high = Math.max(high, at);
        } else {
          below -= seen[at--];
          low = Math.min(low, at);
        }
        part += below;
        seen[at]++;
        below++;
      }
      seen.fill(0, low, high + 1);
      total += part;
    }
  }
  return total;
}

console.log(commonKinds(data[0], data[1], data.slice(2)));
