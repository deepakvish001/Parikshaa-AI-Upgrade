const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let hidden = 0;
let wrongAt = 0;
let asked = 0;
let allowed = 0;

// Is the batch number at most m? At most one answer for a box is false.
function ask(m) {
  if (++asked > allowed) {
    console.log("Too many questions");
    process.exit(0);
  }
  let answer = hidden <= m;
  if (asked === wrongAt) answer = !answer;
  return answer;
}

// Return the batch number, using ask(m).
function findBatch(n) {
  // TODO: your code here
  return 1;
}

for (let i = 0; i < data[0]; i++) {
  const n = data[1 + 3 * i];
  hidden = data[2 + 3 * i];
  wrongAt = data[3 + 3 * i];
  asked = 0;
  let t = 0;
  while (2 ** t < n) t++;
  allowed = 2 * t + 1;
  console.log(findBatch(n));
}
