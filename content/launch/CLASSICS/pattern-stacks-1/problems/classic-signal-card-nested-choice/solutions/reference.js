const rule = require("fs").readFileSync(0, "utf8").trim();

// Return the single character that the rule gives.
function readCard(rule) {
  const stack = [];
  for (let i = rule.length - 1; i >= 0; i--) {
    const ch = rule[i];
    if (stack.length && stack[stack.length - 1] === "?") {
      stack.pop();
      const yes = stack.pop();
      stack.pop();
      const no = stack.pop();
      stack.push(ch === "T" ? yes : no);
    } else {
      stack.push(ch);
    }
  }
  return stack[stack.length - 1];
}

console.log(readCard(rule));
