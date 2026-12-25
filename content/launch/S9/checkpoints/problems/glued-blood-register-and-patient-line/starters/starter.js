const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// One number for each group: 1 for A, 2 for B, 4 for +.
function codes(text) {
  const out = [];
  let value = 0;
  for (const ch of text) {
    if (ch === "A") value |= 1;
    else if (ch === "B") value |= 2;
    else if (ch === "+" || ch === "-") {
      out.push(value | (ch === "+" ? 4 : 0));
      value = 0;
    }
  }
  return out;
}

// Return [patients served, position of the first bag left or 0].
function serveLine(bags, patients) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
