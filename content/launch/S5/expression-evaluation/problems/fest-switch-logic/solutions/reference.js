const lines = require("fs").readFileSync(0, "utf8").split("\n");

// ! binds tightest, then &, then ^, then |, and > (implies) is the weakest.
const PREC = { "!": 4, "&": 3, "^": 2, "|": 1, ">": 0 };

function applyTop(vals, ops) {
  const op = ops.pop();
  if (op === "!") {
    vals.push(1 - vals.pop());
    return;
  }
  const b = vals.pop(); // right operand: pushed last
  const a = vals.pop();
  let v;
  if (op === "&") v = a & b;
  else if (op === "^") v = a ^ b;
  else if (op === "|") v = a | b;
  else v = (1 - a) | b;
  vals.push(v);
}

function evaluate(s) {
  const vals = [];
  const ops = [];
  for (const c of s) {
    if (c === "T" || c === "F") vals.push(c === "T" ? 1 : 0);
    else if (c === "(" || c === "!") ops.push(c);
    else if (c === ")") {
      while (ops[ops.length - 1] !== "(") applyTop(vals, ops);
      ops.pop();
    } else {
      while (ops.length > 0) {
        const top = ops[ops.length - 1];
        if (top === "(") break;
        if (PREC[top] > PREC[c] || (PREC[top] === PREC[c] && c !== ">")) applyTop(vals, ops);
        else break;
      }
      ops.push(c);
    }
  }
  while (ops.length > 0) applyTop(vals, ops);
  return vals[vals.length - 1] === 1 ? "T" : "F";
}

function main() {
  const t = Number(lines[0]);
  const out = [];
  for (let q = 0; q < t; q++) out.push(evaluate(lines[1 + q].trim()));
  process.stdout.write(out.join("\n") + "\n");
}

main();
