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
  // TODO: your code here
  return [];
}

const n = data[0];
const k = data[1];
marked = data.slice(2, 2 + k);
limit = k * (32 - Math.clz32(Math.floor(n / k)) - 1 + 3);
console.log(findMarked(n, k).join(" "));
