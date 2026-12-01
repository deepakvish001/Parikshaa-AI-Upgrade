const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const h = data.slice(1, 1 + n);   // h[0..n-1]: column 1 is h[0]
let water = 0;
// TODO: add up the water that stands above every column
process.stdout.write(String(water) + "\n");
