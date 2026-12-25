const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function batterCups(n, a, b, p, q) {
  if (n === 1) return a;
  let before = a;
  let last = b;
  for (let day = 3; day <= n; day++) {
    const today = (p * last + q * before) % 1000000007;
    before = last;
    last = today;
  }
  return last;
}

console.log(batterCups(data[0], data[1], data[2], data[3], data[4]));
