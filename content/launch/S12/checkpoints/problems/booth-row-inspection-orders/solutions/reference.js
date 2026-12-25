const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i], b[i] is the window of booth i+1. Return the count modulo 1000000007.
function countOrders(a, b) {
  const n = a.length;
  const MOD = 1000000007;
  const row = new Array(n).fill(0);
  for (let length = 1; length <= n; length++) {
    for (let left = 0; left + length <= n; left++) {
      const right = left + length - 1;
      const l = a[left] <= length && length <= b[left];
      const r = a[right] <= length && length <= b[right];
      let ways = 0;
      if (length === 1) {
        ways = l ? 1 : 0;
      } else {
        if (l) ways = row[left + 1];
        if (r) ways += row[left];
      }
      row[left] = ways % MOD;
    }
  }
  return row[0];
}

const a = [], b = [];
for (let i = 0; i < data[0]; i++) {
  a.push(data[1 + 2 * i]);
  b.push(data[2 + 2 * i]);
}
console.log(countOrders(a, b));
