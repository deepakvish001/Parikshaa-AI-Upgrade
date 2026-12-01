// Piles reach 10^18, past 2^53: read them as BigInt. Each pile lasts as many turns as it
// has binary digits, and the piles of 1 are emptied from left to right.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let total = 0;
for (let i = 0; i < n; i++) total += BigInt(data[1 + i]).toString(2).length;
const firstOne = total - n;
const letters = new Array(n);
for (let i = 0; i < n; i++) letters[i] = (firstOne + i + 1) % 2 === 1 ? "A" : "B";
process.stdout.write(String(total) + "\n" + letters.join("") + "\n");
