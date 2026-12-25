const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] for landings 2..n. Night j: Aman a[j] -> b[j] from s[j], Bina c[j] -> d[j] from t[j]. Return q answers.
function meetTimes(n, parent, q, a, b, s, c, d, t) {
  // TODO: your code here
  return new Array(q).fill(-1);
}

// read the input, solve, print
