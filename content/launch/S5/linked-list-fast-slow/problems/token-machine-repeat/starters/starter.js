const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The machine's rule: the next token after x. x * x can pass 2^53: think about BigInt.
function nextToken(x, c, m) {
  // TODO: your code here
  return 0n;
}

// Return [the first press that shows an old token, the length of the loop].
// Use only a few variables, not a list or set of all tokens.
function repeatInfo(x0, c, m) {
  // TODO: your code here
  return [0n, 0n];
}

// read the input, solve, print
