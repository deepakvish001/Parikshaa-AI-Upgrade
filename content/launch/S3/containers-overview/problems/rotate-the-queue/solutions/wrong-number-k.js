// Bug: reads k as a plain Number. Above 2^53 a Number cannot hold every integer,
// so a k such as 999999999999999999 becomes 1000000000000000000 and k % n is wrong.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const m = Number(data[1]);
const names = data.slice(2, 2 + n);
let shift = 0;
for (let i = 0; i < m; i++) shift = (shift + (Number(data[2 + n + i]) % n)) % n;
process.stdout.write(names.slice(shift).concat(names.slice(0, shift)).join(" ") + "\n");
