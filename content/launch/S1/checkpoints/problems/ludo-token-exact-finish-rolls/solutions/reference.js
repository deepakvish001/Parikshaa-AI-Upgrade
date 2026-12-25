const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
let pos = 0;
for (let i = 1; i <= n; i++) {
  if (pos + data[i] <= 30) pos += data[i];
}
console.log(pos);
