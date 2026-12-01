// The template: read all of stdin, answers joined once.
// Times are "HH:MM" strings; turn each into a minute of the day, 0..1439.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function solve(events, out) {
  // events: [hall, "HH:MM", "HH:MM"]; push the number of clash blocks, each block, then "hall busy"
}

const n = Number(data[0]);
const events = [];
for (let i = 0; i < n; i++) events.push([Number(data[1 + 3 * i]), data[2 + 3 * i], data[3 + 3 * i]]);
const out = [];
solve(events, out);
process.stdout.write(out.join("\n") + "\n");
