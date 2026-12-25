const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cnt[j] sacks weigh 2^j kg. Return one answer for each plan.
function fewestCarts(n, k, q, cap, cnt, trips) {
  const order = [...cap].sort((a, b) => b - a);
  const spaces = [];
  const demand = new Array(k);
  let total = 0;
  for (let j = k - 1; j >= 0; j--) {
    total = total * 2 + cnt[j];
    demand[j] = total;
    const row = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) row[i + 1] = row[i] + (order[i] >> j);
    spaces[j] = row;
  }
  return trips.map((limit) => {
    let hired = 0;
    for (let j = k - 1; j >= 0; j--) {
      const need = Math.ceil(demand[j] / limit);
      if (hired <= n && spaces[j][hired] < need) {
        let low = hired + 1, high = n + 1;
        while (low < high) {
          const mid = (low + high) >> 1;
          if (spaces[j][mid] >= need) high = mid;
          else low = mid + 1;
        }
        hired = low;
      }
    }
    return hired <= n ? hired : -1;
  });
}

const [n, k, q] = data;
const cap = data.slice(3, 3 + n);
const cnt = data.slice(3 + n, 3 + n + k);
const trips = data.slice(3 + n + k);
console.log(fewestCarts(n, k, q, cap, cnt, trips).join(" "));
