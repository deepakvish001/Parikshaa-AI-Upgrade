const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const h = data.slice(2, 2 + n);
const best = 0;   // TODO: the smallest (tallest - shortest) over all teams of k students
process.stdout.write(String(best) + "\n");
