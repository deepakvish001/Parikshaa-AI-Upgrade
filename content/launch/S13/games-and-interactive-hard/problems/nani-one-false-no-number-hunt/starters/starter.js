const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const [count, limit, secret, style] = data;
let lied = false;
const state = new Array(count + 1).fill(0); // for each number: 0 fits without a false no, 1 needs one false no, 2 is out
const asked = [];

// Is Nani's number on this list?
function ask(numbers) {
  if (asked.length === limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  asked.push(numbers.slice());
  const read = new Set(numbers);
  let yes;
  if (secret > 0) {
    yes = read.has(secret);
    if (yes && style > 0 && asked.length >= style && !lied) {
      yes = false;
      lied = true;
    }
  } else {
    // she keeps the side that looks harder for you
    const weight = style > 0 ? style : limit - asked.length + 1;
    let balance = 0;
    for (let v = 1; v <= count; v++) {
      if (state[v] === 0) balance += read.has(v) ? weight - 1 : -weight;
      if (state[v] === 1) balance += read.has(v) ? 1 : -1;
    }
    yes = balance > 0;
  }
  for (let v = 1; v <= count; v++) {
    if (yes && !read.has(v)) state[v] = 2;
    if (!yes && read.has(v)) state[v] = Math.min(2, state[v] + 1);
  }
  return yes;
}

// Return the number. Call ask(numbers) at most q times.
function findNumber(n, q) {
  // TODO: your code here
  return 0;
}

const answer = findNumber(count, limit);
console.log([answer, asked.length, ...asked.map((numbers) => [numbers.length, ...numbers].join(" "))].join("\n"));
