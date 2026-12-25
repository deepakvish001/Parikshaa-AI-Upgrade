const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const hidden = data[1];
let asked = 0;

function ask(group) {
  if (++asked > 256) {
    console.log("Too many questions");
    process.exit(0);
  }
  let kings = 0;
  for (const box of new Set(group)) if (hidden[box - 1] === "1") kings++;
  return kings;
}

// Return a string of n characters, 1 for a king. Call ask(list of box numbers) at most 256 times.
function findKings(n) {
  // TODO: your code here
  return "0".repeat(n);
}

console.log(findKings(Number(data[0])));
