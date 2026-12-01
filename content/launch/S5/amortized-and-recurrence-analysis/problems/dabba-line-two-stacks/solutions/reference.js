const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The line of dabbas is a queue made of two crates (stacks).
// inp: crate A, where new dabbas go on top. out: crate B, its top is the oldest dabba.
const inp = [];
const out = [];
let moves = 0;

function pushDabba(x) {
  inp.push(x);
}

// Return the number of the oldest dabba and remove it, or -1 if there is no dabba.
function popDabba() {
  if (out.length === 0) {
    // Crate B is empty: move every dabba of crate A, top first.
    while (inp.length > 0) {
      out.push(inp.pop());
      moves++;
    }
  }
  if (out.length === 0) return -1;
  return out.pop();
}

const q = Number(data[0]);
let pos = 1;
const res = [];
for (let i = 0; i < q; i++) {
  if (data[pos] === "+") {
    pushDabba(Number(data[pos + 1]));
    pos += 2;
  } else {
    const x = popDabba();
    res.push(x === -1 ? "EMPTY" : String(x));
    pos += 1;
  }
}
res.push(String(moves));
process.stdout.write(res.join("\n") + "\n");
