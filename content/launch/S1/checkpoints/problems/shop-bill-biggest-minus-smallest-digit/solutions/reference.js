const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = Number(data[0]);
let big = 0, small = 9;
while (n > 0) {
  const d = n % 10;
  big = Math.max(big, d);
  small = Math.min(small, d);
  n = Math.floor(n / 10);
}
console.log(big - small);
