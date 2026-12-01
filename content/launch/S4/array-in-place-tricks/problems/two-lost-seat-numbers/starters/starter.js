const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const b = data.slice(1, n - 1);   // the n - 2 seats on the chart
const p = 0, q = 0;   // TODO: the 2 lost seats, p < q
process.stdout.write(p + " " + q + "\n");
