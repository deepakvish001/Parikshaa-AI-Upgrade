const lines = require("fs").readFileSync(0, "utf8").split("\n");

// line is one whole line "first last city" with single spaces, like "aMaN verMA delhi".
// Return "LAST, First (city)": the last name all capitals, the first name with only its
// first letter capital, and the city exactly as typed. Example: "VERMA, Aman (delhi)".
function makeCard(line) {
  // TODO: your code here
  return "";
}

const n = Number(lines[0]);
const out = [];
for (let k = 0; k < n; k++) out.push(makeCard(lines[1 + k].replace(/\r$/, "")));
process.stdout.write(out.join("\n") + "\n");
