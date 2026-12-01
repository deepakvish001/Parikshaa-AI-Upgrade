const lines = require("fs").readFileSync(0, "utf8").split("\n");

function evaluatePrefix(tokens) {
  // Prefix: scan from the RIGHT end. A number is pushed; an operator pops its two operands.
  // Values reach 10^18, past 2^53, so they are BigInt.
  const stk = [];
  for (let i = tokens.length - 1; i >= 0; i--) {
    const tok = tokens[i];
    if (tok === "+" || tok === "-" || tok === "*") {
      // The operand pushed last is the one written first: the LEFT operand.
      const a = stk.pop();
      const b = stk.pop();
      let val;
      if (tok === "+") val = a + b;
      else if (tok === "-") val = a - b;
      else val = a * b;
      stk.push(val);
    } else {
      stk.push(BigInt(tok));
    }
  }
  return stk[stk.length - 1];
}

function main() {
  const t = Number(lines[0]);
  const out = [];
  for (let q = 0; q < t; q++) {
    const tokens = lines[1 + q].trim().split(" ");
    out.push(evaluatePrefix(tokens).toString());
  }
  process.stdout.write(out.join("\n") + "\n");
}

main();
