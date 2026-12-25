const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Write readTicket(text): it returns { name, seat, fare } or throws an Error with a message from the statement.
function readTicket(text) {
  return {};
}

const q = Number(lines[0]);
const out = [];
for (let i = 1; i <= q; i++) {
  try {
    out.push(JSON.stringify(readTicket(lines[i])));
  } catch (e) {
    out.push(e instanceof Error ? `rejected: ${e.message}` : "not an Error");
  }
}
console.log(out.join("\n"));
