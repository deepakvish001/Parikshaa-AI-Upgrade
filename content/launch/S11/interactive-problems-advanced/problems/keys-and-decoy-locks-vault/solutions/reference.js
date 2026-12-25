const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let keySize = [];
let lockSize = [];
let used = 0;
let limit = 0;

function ask(i, j) {
  if (++used > limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  return Math.sign(keySize[i - 1] - lockSize[j - 1]);
}

function matchKeys(n, m) {
  let seed = 20260;
  const random = (bound) => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return (seed >>> 0) % bound;
  };
  const answer = new Array(n).fill(0);
  const work = [[Array.from({ length: n }, (_, i) => i + 1), Array.from({ length: m }, (_, j) => j + 1)]];
  while (work.length) {
    const [keys, locks] = work.pop();
    if (!keys.length) continue;
    const pivot = keys[random(keys.length)];
    const smallLocks = [];
    const bigLocks = [];
    const smallKeys = [];
    const bigKeys = [];
    let partner = 0;
    for (const j of locks) {
      const r = ask(pivot, j);
      if (r > 0) smallLocks.push(j);
      else if (r < 0) bigLocks.push(j);
      else partner = j;
    }
    answer[pivot - 1] = partner;
    for (const i of keys) {
      if (i === pivot) continue;
      if (ask(i, partner) < 0) smallKeys.push(i);
      else bigKeys.push(i);
    }
    work.push([smallKeys, smallLocks]);
    work.push([bigKeys, bigLocks]);
  }
  return answer;
}

const n = data[0];
const m = data[1];
keySize = data.slice(2, 2 + n);
lockSize = data.slice(2 + n, 2 + n + m);
limit = 3 * (n + m) * (32 - Math.clz32(n));
console.log(matchKeys(n, m).join(" "));
