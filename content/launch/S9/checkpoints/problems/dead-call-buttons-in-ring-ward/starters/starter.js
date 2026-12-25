const [n, low, s, length] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

let bits = 0;
while (2 ** bits < low) bits++;
const limit = Math.ceil(n / low) + 2 * bits;
let used = 0;

function ask(bed) {
  if (++used > limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  return (((bed - s) % n) + n) % n < length;
}

// low is the number L. ask(i) is true if the button of bed i is dead. Return [first, last].
function findDead(n, low, ask) {
  // TODO: your code here
  return [1, 1];
}

// call your function and print
