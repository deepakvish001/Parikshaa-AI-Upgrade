const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const r = data.slice(1, 1 + n);           // our raiders
const d = data.slice(1 + n, 1 + 2 * n);   // their defenders
let wins = 0;
// TODO: the most matches our raiders can win
process.stdout.write(wins + "\n");
