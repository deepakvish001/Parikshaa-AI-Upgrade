const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);   // the item codes on the slips
const out = [];
// TODO: every code, most frequent first, ties by the smaller code, each as often as it appears
process.stdout.write(out.join(" ") + "\n");
