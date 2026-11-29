const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const L = Number(data[0]);
const g = Number(data[1]);
let posts = 0;
for (let pos = 0; pos <= L; pos += g) {  // positions 0, g, 2g, ..., L
    posts++;
}
console.log(String(posts));
