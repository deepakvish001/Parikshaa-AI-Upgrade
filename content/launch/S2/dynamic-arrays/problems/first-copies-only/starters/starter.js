const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MAX_TOKEN = 1000000;

// Return a NEW array with the first copy of each token, in the order they first appear.
// Tip: a Uint8Array seen of MAX_TOKEN + 1 boxes tells you if a token is already in the answer.
function firstCopies(v) {
  const firsts = [];
  // TODO: your code here
  return firsts;
}

const n = Number(data[0]);
const v = [];
for (let i = 0; i < n; i++) v.push(Number(data[1 + i]));
const firsts = firstCopies(v);
process.stdout.write(firsts.length + "\n" + firsts.join(" ") + "\n");
