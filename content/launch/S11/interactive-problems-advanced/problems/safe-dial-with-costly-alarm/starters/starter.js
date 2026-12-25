const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let codeX = 0;
let costTrue = 0;
let costFalse = 0;
let spent = 0;
let limit = 0;

function ask(y) {
  const answer = codeX <= y;
  spent += answer ? costTrue : costFalse;
  if (spent > limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  return answer;
}

function findCode(n, a, b, budget) {
  // TODO: your code here
  return 1;
}

const out = [];
for (let i = 0; i < data[0]; i++) {
  const [n, a, b, budget, x] = data.slice(1 + 5 * i, 6 + 5 * i);
  codeX = x;
  costTrue = a;
  costFalse = b;
  limit = budget;
  spent = 0;
  out.push(findCode(n, a, b, budget));
}
console.log(out.join("\n"));
