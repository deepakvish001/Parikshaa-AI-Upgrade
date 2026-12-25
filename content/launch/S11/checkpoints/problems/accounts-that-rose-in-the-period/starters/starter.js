const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// account[i], balance[i] for i = 1..n; queries holds [l, r]. Return one count for each.
function risenAccounts(n, account, balance, queries) {
  // TODO: your code here
  return queries.map(() => 0);
}

// read the input, solve, print
