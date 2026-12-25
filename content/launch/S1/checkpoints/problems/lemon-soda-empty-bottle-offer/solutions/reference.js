const [n, k] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let drunk = n;
let empty = n;
while (empty >= k) {
  empty = empty - k + 1;
  drunk++;
}
console.log(drunk);
