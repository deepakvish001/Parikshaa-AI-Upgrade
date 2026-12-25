let n = Number(require("fs").readFileSync(0, "utf8").trim());
const table = [6, 2, 5, 5, 4, 5, 6, 3, 7, 6];
let total = 0;
do {
  total += table[n % 10];
  n = Math.floor(n / 10);
} while (n > 0);
console.log(total);
