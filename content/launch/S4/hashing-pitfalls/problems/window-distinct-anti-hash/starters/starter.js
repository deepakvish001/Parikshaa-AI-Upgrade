const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], w = data[1];
const a = data.slice(2, 2 + n);
const out = [];
// TODO: for every window a[s..s+w-1], push how many different cards it has
process.stdout.write(out.join("\n") + "\n");
