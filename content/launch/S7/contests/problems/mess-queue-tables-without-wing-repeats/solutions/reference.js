const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w[i] is the wing of the student at place i. Return the number of plans modulo 1000000007.
function seatingPlans(w) {
  const mod = 1000000007;
  const n = w.length;
  const before = new Array(n + 2).fill(0);
  before[1] = 1;
  const seen = new Map();
  let left = 0;
  let plans = 1;
  for (let i = 1; i <= n; i++) {
    const wing = w[i - 1];
    left = Math.max(left, seen.get(wing) || 0);
    seen.set(wing, i);
    plans = i - 2 >= left ? (before[i - 1] - before[left] + mod) % mod : 0;
    before[i + 1] = (before[i] + plans) % mod;
  }
  return plans;
}

console.log(String(seatingPlans(data.slice(1))));
