const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function toranWays(n, m) {
  let single = m;
  let pairEnd = 0;
  for (let flag = 2; flag <= n; flag++) {
    const fresh = ((single + pairEnd) * (m - 1)) % 1000000007;
    pairEnd = single;
    single = fresh;
  }
  return (single + pairEnd) % 1000000007;
}

console.log(toranWays(data[0], data[1]));
