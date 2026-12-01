const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Greedy check on sorted positions: start a string at the first dark house and stretch it
// as far as it goes; the next house past its end starts the next string.
function stringsNeeded(xs, length) {
  let count = 1;
  let start = xs[0];
  for (const v of xs) {
    if (v > start + length) {
      count++;
      start = v;
    }
  }
  return count;
}

// Binary search on the length: a longer string never needs more strings.
function shortestString(pos, k) {
  const xs = pos.slice().sort((a, b) => a - b);
  let lo = 0;
  let hi = xs[xs.length - 1] - xs[0];
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (stringsNeeded(xs, mid) <= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

let p = 0;
const t = Number(data[p++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[p++]);
  const k = Number(data[p++]);
  const pos = new Array(n);
  for (let i = 0; i < n; i++) pos[i] = Number(data[p++]);
  out.push(String(shortestString(pos, k)));
}
process.stdout.write(out.join("\n") + "\n");
