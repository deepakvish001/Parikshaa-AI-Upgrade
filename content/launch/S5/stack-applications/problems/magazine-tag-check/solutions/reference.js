const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// tokens are like "<poem>" (an opening tag) or "</poem>" (a closing tag).
// Return "OK d" with d the deepest nesting, or "BAD i" with i the 1-based position of the
// first mistake (tokens.length + 1 if some tags are still open at the end).
function checkTags(tokens) {
  const st = []; // names of the open tags; st[st.length - 1] is the newest
  let depth = 0; // the deepest nesting seen so far
  for (let k = 0; k < tokens.length; k++) {
    const tok = tokens[k];
    if (tok[1] !== "/") {
      st.push(tok.slice(1, -1));
      depth = Math.max(depth, st.length);
    } else {
      const name = tok.slice(2, -1);
      if (st.length === 0 || st[st.length - 1] !== name) return "BAD " + (k + 1);
      st.pop();
    }
  }
  if (st.length > 0) return "BAD " + (tokens.length + 1);
  return "OK " + depth;
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let q = 0; q < t; q++) {
  const m = Number(data[pos]);
  out.push(checkTags(data.slice(pos + 1, pos + 1 + m)));
  pos += 1 + m;
}
process.stdout.write(out.join("\n") + "\n");
