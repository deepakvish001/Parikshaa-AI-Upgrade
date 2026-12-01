const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = 0;

// The contest template: 1 pointer over the tokens, a loop over the t garlands, answers joined once.
function solve() {
  // TODO: read n = Number(data[p++]) and the n kinds; return the total thread length
  return 0;
}

const out = [];
let t = Number(data[p++]);
while (t-- > 0) solve();
// TODO: push each answer into out
process.stdout.write(out.join("\n") + "\n");
