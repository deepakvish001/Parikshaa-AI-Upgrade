"use strict";
const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Write changes(before, after): an array of "- path", "~ path" and "+ path" lines.
function changes(before, after) {
  return [];
}

const out = [];
for (let i = 0; i < Number(lines[0]); i++) {
  const res = changes(JSON.parse(lines[1 + 2 * i]), JSON.parse(lines[2 + 2 * i]));
  out.push(res.length, ...res);
}
console.log(out.join("\n"));
