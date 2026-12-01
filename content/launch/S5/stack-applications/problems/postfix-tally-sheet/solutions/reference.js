const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Values reach 10^18, beyond 2^53, so the stack holds BigInt numbers.
function evaluatePostfix(tokens) {
  const st = []; // the stack of numbers; st[st.length - 1] is the top
  for (const tok of tokens) {
    if (tok === "+" || tok === "-" || tok === "*") {
      const b = st.pop(); // the first pop is the RIGHT operand
      const a = st.pop(); // the second pop is the LEFT operand
      if (tok === "+") st.push(a + b);
      else if (tok === "-") st.push(a - b);
      else st.push(a * b);
    } else {
      st.push(BigInt(tok));
    }
  }
  return st[st.length - 1];
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let q = 0; q < t; q++) {
  const k = Number(data[pos]);
  out.push(String(evaluatePostfix(data.slice(pos + 1, pos + 1 + k))));
  pos += 1 + k;
}
process.stdout.write(out.join("\n") + "\n");
