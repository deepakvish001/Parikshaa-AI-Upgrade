// Return true if some pair of brackets in s is useless.
function uselessPair(s) {
  const hasOp = [];
  for (const ch of s) {
    if (ch === "(") {
      hasOp.push(false);
    } else if (ch === ")") {
      if (!hasOp.pop()) return true;
    } else if ("+-*/".includes(ch) && hasOp.length > 0) {
      hasOp[hasOp.length - 1] = true;
    }
  }
  return false;
}

const s = require("fs").readFileSync(0, "utf8").trim();
console.log(uselessPair(s) ? "yes" : "no");
