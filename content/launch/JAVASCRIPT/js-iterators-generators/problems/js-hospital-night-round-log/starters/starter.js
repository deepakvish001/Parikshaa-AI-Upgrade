const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Write the generator function nightRound here.
function* nightRound(beds, log) {
    // TODO: your code here
}

const q = Number(lines[0].split(" ")[1]);
const beds = lines[1].trim().split(/\s+/);
const out = [];
const log = (text) => out.push(text);
let round = nightRound(beds, log);
for (let i = 0; i < q; i++) {
  const [cmd, arg] = lines[2 + i].trim().split(/\s+/);
  if (cmd === "new") {
    round = nightRound(beds, log);
    continue;
  }
  try {
    const r = cmd === "next" ? round.next() : cmd === "stop" ? round.return(arg) : round.throw(new Error(arg));
    out.push(r.done ? `done ${r.value === undefined ? "-" : r.value}` : `bed ${r.value}`);
  } catch (error) {
    out.push(`error ${error.message}`);
  }
}
console.log(out.join("\n"));
