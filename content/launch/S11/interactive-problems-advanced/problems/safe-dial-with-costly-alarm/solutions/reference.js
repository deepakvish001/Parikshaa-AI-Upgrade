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
  const room = new Array(budget + 1).fill(1);
  for (let c = Math.max(a, b); c <= budget; c++) room[c] = Math.min(n, room[c - a] + room[c - b]);
  let lo = 1;
  let hi = n;
  let left = budget;
  while (lo < hi) {
    const take = room[left - a];
    const mid = Math.min(hi - 1, lo + take - 1);
    if (ask(mid)) {
      hi = mid;
      left -= a;
    } else {
      lo = mid + 1;
      left -= b;
    }
  }
  return lo;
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
