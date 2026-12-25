const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the number of fixable stretches.
function countStretches(s, t) {
  const seen = [1, 0, 0, 0];
  let total = 0;
  let state = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== t[i]) state ^= 1 << (i % 3);
    const key = Math.min(state, state ^ 7);
    total += seen[key];
    seen[key]++;
  }
  return total;
}

console.log(String(countStretches(data[1], data[2])));
