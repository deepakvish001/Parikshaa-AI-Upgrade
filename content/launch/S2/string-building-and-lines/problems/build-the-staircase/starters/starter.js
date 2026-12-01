const n = Number(require("fs").readFileSync(0, "utf8").trim().split(/\s+/)[0]);

// Return the whole staircase as one string: n rows, row i has i '#' at the right end
// of a width of n, with spaces on the left and no spaces after the last '#'.
// End every row with "\n".
function staircase(n) {
  // TODO: your code here
  return "";
}

process.stdout.write(staircase(n));
