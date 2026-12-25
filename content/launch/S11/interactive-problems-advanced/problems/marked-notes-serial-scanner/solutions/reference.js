const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let marked = [];
let used = 0;
let limit = 0;

function ask(l, r) {
  if (++used > limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  let lo = 0;
  let hi = marked.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (marked[mid] < l) lo = mid + 1;
    else hi = mid;
  }
  return lo < marked.length && marked[lo] <= r;
}

function findMarked(n, k) {
  let size = 1;
  while (k * size * 2 <= n) size *= 2;
  const found = [];
  let start = 1;
  while (found.length < k) {
    let lo = start;
    let hi = Math.min(n, start + size - 1);
    if (!ask(lo, hi)) {
      start = hi + 1;
      continue;
    }
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (ask(lo, mid)) hi = mid;
      else lo = mid + 1;
    }
    found.push(lo);
    start = lo + 1;
  }
  return found;
}

const n = data[0];
const k = data[1];
marked = data.slice(2, 2 + k);
limit = k * (32 - Math.clz32(Math.floor(n / k)) - 1 + 3);
console.log(findMarked(n, k).join(" "));
