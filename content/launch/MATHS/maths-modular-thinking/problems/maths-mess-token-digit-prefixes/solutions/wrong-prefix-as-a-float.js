const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// token is a string of digits, k a number. Return [lucky moments, counter number].
function tokenCounter(token, k) {
  let rest = 0;
  let lucky = 0;
  let length = 0;
  for (const ch of token) {
    length++;
    rest = Number(token.slice(0, Math.min(length, 300))) % k;
    if (rest === 0) lucky++;
  }
  return [lucky, rest];
}

console.log(tokenCounter(data[1], Number(data[0])).join(" "));
