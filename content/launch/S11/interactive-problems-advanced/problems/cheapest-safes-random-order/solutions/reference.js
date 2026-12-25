const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let strength = [];
let used = 0;
let limit = 0;

function ask(i, c) {
  if (++used > limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  return c >= strength[i - 1];
}

function cheapestSafes(m, k) {
  let seed = 771;
  const random = (bound) => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return (seed >>> 0) % bound;
  };
  const order = Array.from({ length: m }, (_, i) => i + 1);
  for (let i = m - 1; i > 0; i--) {
    const j = random(i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  const best = [];
  for (const i of order) {
    let cap = 1000000000;
    if (best.length === k) {
      const [worst, who] = best[k - 1];
      cap = i < who ? worst : worst - 1;
      if (cap < 1 || !ask(i, cap)) continue;
    }
    let lo = 1;
    let hi = cap;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (ask(i, mid)) hi = mid;
      else lo = mid + 1;
    }
    let at = best.length;
    while (at > 0 && (best[at - 1][0] > lo || (best[at - 1][0] === lo && best[at - 1][1] > i))) at--;
    best.splice(at, 0, [lo, i]);
    if (best.length > k) best.pop();
  }
  return best.map((p) => p[1]);
}

const m = data[0];
const k = data[1];
strength = data.slice(2, 2 + m);
limit = m + 40000;
console.log(cheapestSafes(m, k).join(" "));
