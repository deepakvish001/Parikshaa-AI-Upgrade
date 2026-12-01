const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// s is a date written as DD-MM-YYYY. Return the same date written as YYYY/MM/DD.
function reformatDate(s) {
  // TODO: your code here
  return s;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(reformatDate(data[1 + k]));
process.stdout.write(out.join("\n") + "\n");
