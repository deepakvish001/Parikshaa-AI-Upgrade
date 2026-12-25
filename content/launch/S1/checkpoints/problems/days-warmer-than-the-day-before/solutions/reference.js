const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
let count = 0;
for (let i = 2; i <= n; i++) {
  if (data[i] > data[i - 1]) count++;
}
console.log(count);
