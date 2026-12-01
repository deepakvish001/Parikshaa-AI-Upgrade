const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];   // s[0..n-1], each 'R', 'G' or 'B'
let ans = 0;
// TODO: count the pieces that hold all 3 colours
process.stdout.write(String(ans) + "\n");
