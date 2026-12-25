const [n, k, t] = require("fs").readFileSync(0, "utf8").trim().split(/\s+/).map(Number);
const MOD = 998244353;

// Return the number of throws of n dice with k faces that total t, modulo MOD.
function countThrows(n, k, t) {
  let prev = new Array(t + 1).fill(0);
  let cur = new Array(t + 1).fill(0);
  prev[0] = 1;
  for (let die = 1; die <= n; die++) {
    cur.fill(0);
    let window = 0;
    const top = Math.min(t, die * k);
    for (let s = 1; s <= top; s++) {
      window += prev[s - 1];
      if (s > k) window -= prev[s - k - 1];
      cur[s] = window % MOD;
    }
    [prev, cur] = [cur, prev];
  }
  return prev[t];
}

console.log(String(countThrows(n, k, t)));
