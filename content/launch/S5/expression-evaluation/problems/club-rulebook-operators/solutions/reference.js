const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// Shunting-yard with a table: prec[c] is the level of c, right[c] is true if c groups right to left.
function toPostfix(s, prec, right) {
  const out = [];
  const ops = [];
  for (const c of s) {
    if (c >= "a" && c <= "z") out.push(c);
    else if (c === "(") ops.push(c);
    else if (c === ")") {
      while (ops[ops.length - 1] !== "(") out.push(ops.pop());
      ops.pop();
    } else {
      const p = prec.get(c);
      while (ops.length > 0) {
        const top = ops[ops.length - 1];
        if (top === "(") break;
        const tp = prec.get(top);
        if (tp > p || (tp === p && !right.get(c))) out.push(ops.pop());
        else break;
      }
      ops.push(c);
    }
  }
  while (ops.length > 0) out.push(ops.pop());
  return out.join("");
}

function main() {
  let pos = 0;
  const k = Number(data[pos++]);
  const prec = new Map();
  const right = new Map();
  for (let i = 0; i < k; i++) {
    const c = data[pos++];
    prec.set(c, Number(data[pos++]));
    right.set(c, data[pos++] === "R");
  }
  const t = Number(data[pos++]);
  const out = [];
  for (let q = 0; q < t; q++) out.push(toPostfix(data[pos++], prec, right));
  process.stdout.write(out.join("\n") + "\n");
}

main();
