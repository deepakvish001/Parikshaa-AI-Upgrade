const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 998244353;

function path(base, length, cap) {
  const free = new Int32Array(cap);
  const used = new Int32Array(cap);
  free.set(base);
  let top = base.length;
  for (let step = 0; step < length; step++) {
    top = Math.min(cap, top + 1);
    for (let j = top - 1; j >= 0; j--) {
      const both = (free[j] + used[j]) % M;
      used[j] = j > 0 ? free[j - 1] : 0;
      free[j] = both;
    }
  }
  const out = new Int32Array(top);
  for (let j = 0; j < top; j++) out[j] = (free[j] + used[j]) % M;
  return out;
}

function countAssignments(n, bans) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
