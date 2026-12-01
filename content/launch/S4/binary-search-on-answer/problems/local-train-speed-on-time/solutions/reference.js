const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(tok[0]);
const [whole, frac] = tok[1].split(".");
const h = Number(whole) * 100 + Number(frac);   // H in hundredths of an hour
const d = [];
let mx = 0;
for (let i = 0; i < n; i++) {
  d.push(Number(tok[2 + i]));
  if (d[i] > mx) mx = d[i];
}

// Hundredths of an hour from the start to the last station at speed s; stops early once it passes h.
function trip(s) {
  let hours = 0;
  for (let i = 0; i + 1 < n; i++) {
    hours += Math.floor((d[i] + s - 1) / s);
    if (100 * hours > h) return h + 1;
  }
  return 100 * hours + Math.floor((100 * d[n - 1] + s - 1) / s);
}

let lo = 1, hi = 100 * mx, ans = -1;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (trip(mid) <= h) {
    ans = mid;
    hi = mid - 1;
  } else {
    lo = mid + 1;
  }
}
console.log(String(ans));
