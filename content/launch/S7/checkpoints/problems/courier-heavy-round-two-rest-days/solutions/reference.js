const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestPay(light, heavy) {
  let three = 0, two = 0, one = 0;
  for (let i = 0; i < light.length; i++) {
    const now = Math.max(one + light[i], three + heavy[i]);
    three = two; two = one; one = now;
  }
  return one;
}

const n = data[0];
console.log(String(bestPay(data.slice(1, n + 1), data.slice(n + 1))));
