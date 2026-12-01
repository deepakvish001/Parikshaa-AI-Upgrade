const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Difference array over the stretches 0..L-1 (stretch s runs from stop s to stop s + 1).
// Group k rides on stretches a..b-1: +c at a, -c at b. Loads stay below 2^53: Numbers are exact.
// Returns [largest load, first stretch with it, number of stretches with it].
function peakLoad(c, a, b, L) {
  const diff = new Float64Array(L + 1);
  for (let k = 0; k < c.length; k++) {
    diff[a[k]] += c[k];
    diff[b[k]] -= c[k];
  }
  let load = 0, best = -1, first = -1, times = 0;
  for (let s = 0; s < L; s++) {
    load += diff[s];
    if (load > best) {
      best = load; first = s; times = 1;
    } else if (load === best) {
      times++;
    }
  }
  return [best, first, times];
}

let pos = 0;
const n = Number(data[pos++]), L = Number(data[pos++]);
const c = new Array(n), a = new Array(n), b = new Array(n);
for (let k = 0; k < n; k++) {
  c[k] = Number(data[pos++]);
  a[k] = Number(data[pos++]);
  b[k] = Number(data[pos++]);
}
console.log(peakLoad(c, a, b, L).join(" "));
