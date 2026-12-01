const lines = require("fs").readFileSync(0, "utf8").split("\n");

function toPrefix(s) {
  // A stack of strings: each entry is a finished operand, already written in prefix.
  const stk = [];
  for (const c of s) {
    if ("+-*/^".includes(c)) {
      // Postfix: the right operand was pushed last, so it comes off first.
      const b = stk.pop();
      const a = stk.pop();
      stk.push(c + a + b);
    } else {
      stk.push(c);
    }
  }
  return stk[stk.length - 1];
}

function main() {
  const t = Number(lines[0]);
  const out = [];
  for (let q = 0; q < t; q++) {
    out.push(toPrefix(lines[1 + q].trim()));
  }
  process.stdout.write(out.join("\n") + "\n");
}

main();
