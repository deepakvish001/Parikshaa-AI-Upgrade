const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++];
const slots = [];
for (let i = 0; i < n; i++) slots.push([data[pos++], data[pos++]]);
const g = 0;      // TODO: how many slots Raju's shortest-first rule books
const best = 0;   // TODO: the most slots any plan can book
process.stdout.write(`${g} ${best}\n${g === best ? "YES" : "NO"}\n`);
