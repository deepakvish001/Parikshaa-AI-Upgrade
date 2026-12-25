const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let up = [];
let secretRoom = 1;
let used = 0;
let limit = 0;

function ask(v) {
  if (++used > limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  let a = v;
  let b = secretRoom;
  let steps = 0;
  while (a !== b) {
    if (a > b) a = up[a];
    else b = up[b];
    steps++;
  }
  return steps;
}

function findRoom(n, parent) {
  // TODO: your code here
  return 1;
}

const n = data[0];
secretRoom = data[1];
up = [0, 0, ...data.slice(2, n + 1)];
limit = 32 - Math.clz32(n);
console.log(findRoom(n, up));
