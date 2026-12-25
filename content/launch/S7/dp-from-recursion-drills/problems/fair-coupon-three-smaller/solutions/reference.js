const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestCoupon(n, a, b, c, f) {
  const memo = new Map([[0, 0]]);
  const value = (x) => {
    if (!memo.has(x)) {
      const trade = value(Math.floor(x / a)) + value(Math.floor(x / b)) + value(Math.floor(x / c)) - f;
      memo.set(x, Math.max(x, trade));
    }
    return memo.get(x);
  };
  return value(n);
}

console.log(bestCoupon(data[0], data[1], data[2], data[3], data[4]));
