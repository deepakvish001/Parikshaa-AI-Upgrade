const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const late = Number(data[1]), limit = Number(data[2]), fixed = BigInt(data[3]);
let lowEnd = 1n, highEnd = BigInt(data[0]);
const asked = [];
const levels = new Array(late + 1).fill(1n);
while (levels[levels.length - 1] < highEnd) levels.push(levels[levels.length - 1] + levels[levels.length - 1 - late]);

// about how many more questions you need if x is in low..high
function trouble(low, high) {
  let level = 0, lost = 0;
  while (levels[level] < high - low + 1n) level++;
  while (lost < late) {
    const m = asked[asked.length - late + lost];
    if (low <= m && m < high) break;
    lost++;
  }
  return level + lost;
}

// m is a BigInt
function ask(m) {
  if (asked.length === limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  asked.push(m);
  const k = asked.length;
  if (k <= late) return -1;
  const old = asked[k - 1 - late];
  let yes;
  if (fixed > 0n) yes = fixed <= old;
  else if (old < lowEnd || old >= highEnd) yes = old >= highEnd;
  else {
    const a = trouble(lowEnd, old), b = trouble(old + 1n, highEnd);
    yes = a > b || (a === b && old - lowEnd + 1n >= highEnd - old);
  }
  if (yes) highEnd = old < highEnd ? old : highEnd;
  else lowEnd = old + 1n > lowEnd ? old + 1n : lowEnd;
  return yes ? 1 : 0;
}

// n is a BigInt. Return x as a BigInt. Call ask(m) at most q times.
function findNumber(n, d, q) {
  // TODO: your code here
  return 1n;
}

const answer = findNumber(highEnd, late, limit);
console.log(`${answer}\n${asked.length}\n${asked.join(" ")}`);
