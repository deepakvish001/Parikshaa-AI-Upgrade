const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Levels: + - lowest, then * /, then unary minus 'u', then ^ (the strongest). ^ groups right to left.
const PREC = { "+": 1, "-": 1, "*": 2, "/": 2, u: 3, "^": 4 };

function applyTop(hts, ops) {
  const op = ops.pop();
  if (op === "u") {
    hts.push(hts.pop() + 1);
    return;
  }
  const b = hts.pop();
  const a = hts.pop();
  hts.push(Math.max(a, b) + 1);
}

function countRounds(s) {
  const hts = [];
  const ops = [];
  let expect = true;
  for (const c of s) {
    if (c >= "a" && c <= "z") {
      hts.push(0);
      expect = false;
    } else if (c === "(") {
      ops.push(c);
    } else if (c === ")") {
      while (ops[ops.length - 1] !== "(") applyTop(hts, ops);
      ops.pop();
      expect = false;
    } else if (c === "-" && expect) {
      ops.push("u"); // unary minus: pop nothing
    } else {
      const p = PREC[c];
      while (ops.length > 0) {
        const top = ops[ops.length - 1];
        if (top === "(") break;
        if (PREC[top] > p || (PREC[top] === p && c !== "^")) applyTop(hts, ops);
        else break;
      }
      ops.push(c);
      expect = true;
    }
  }
  while (ops.length > 0) applyTop(hts, ops);
  return hts[hts.length - 1];
}

function main() {
  const t = Number(lines[0]);
  const out = [];
  for (let q = 0; q < t; q++) out.push(String(countRounds(lines[1 + q].trim())));
  process.stdout.write(out.join("\n") + "\n");
}

main();
