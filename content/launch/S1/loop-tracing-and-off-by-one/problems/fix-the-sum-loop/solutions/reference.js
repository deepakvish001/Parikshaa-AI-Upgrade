const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let total = 0;   // at most 500000500000: safe in a JavaScript Number
for (let i = 1; i <= n; i++) {  // fixed: <= so that n itself is added
    total += i;
}
console.log(String(total));
