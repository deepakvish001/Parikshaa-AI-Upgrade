const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// ops: in order; ["C", l, r] closes [l, r), ["O", l, r] opens [l, r), ["Q", p] asks which
// closed stretch holds point p. Return one output line per operation:
//   after C or O: "count total" (closed stretches, total closed length)
//   after Q: "a b" for the closed stretch [a, b) that holds p, or "-1"
function closureRegister(ops) {
  // TODO: your code here
  return ops.map(() => "0 0");
}

// read the input, solve, print
