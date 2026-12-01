const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const a = data.slice(pos, pos + n);        // stick lengths
const xs = data.slice(pos + n, pos + n + q);   // the limit of each customer
const ans = new Array(q).fill(0);
// TODO: fill ans[k], the largest perimeter for customer k, or 0
process.stdout.write(ans.join("\n") + "\n");
