const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// x lists the shot positions in order. Return the total number of clicks.
function totalClicks(b, x) {
  const old = new Array(64).fill(0);
  let total = 0;
  for (let value of x) {
    for (let i = 0; i < 64; i++) {
      const digit = ((value % b) + b) % b;
      value = (value - digit) / -b;
      total += Math.abs(digit - old[i]);
      old[i] = digit;
    }
  }
  return total;
}

const [b, n] = data;
console.log(String(totalClicks(b, data.slice(2, 2 + n))));
