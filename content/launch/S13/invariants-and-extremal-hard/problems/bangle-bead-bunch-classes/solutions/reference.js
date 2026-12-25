const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const BASE = 1048576; // a run is one number: colour * BASE + count

function smallestRotation(ring) {
  const n = ring.length;
  let i = 0, j = 1, same = 0;
  while (i < n && j < n && same < n) {
    const a = ring[(i + same) % n], b = ring[(j + same) % n];
    if (a === b) {
      same++;
      continue;
    }
    if (a > b) i += same + 1;
    else j += same + 1;
    if (i === j) j++;
    same = 0;
  }
  const start = Math.min(i, j);
  return ring.slice(start).concat(ring.slice(0, start)).join(",");
}

// k[i] is the bunch size of colour i (from 1); a bangle is a list of [colour, count]. Return the answers.
function sameBangle(k, bangles) {
  const first = new Map();
  const answer = [];
  for (const runs of bangles) {
    const stack = [];
    for (const [colour, count] of runs) {
      let beads = count;
      if (stack.length && stack[stack.length - 1][0] === colour) beads += stack.pop()[1];
      beads %= k[colour];
      if (beads) stack.push([colour, beads]);
    }
    let lo = 0, hi = stack.length - 1;
    while (lo < hi && stack[lo][0] === stack[hi][0]) {
      const beads = (stack[lo][1] + stack[hi][1]) % k[stack[lo][0]];
      hi--;
      if (beads) {
        stack[lo][1] = beads;
        break;
      }
      lo++;
    }
    const ring = stack.slice(lo, hi + 1).map(([colour, beads]) => colour * BASE + beads);
    const one = smallestRotation(ring), two = smallestRotation(ring.reverse());
    const name = one < two ? one : two;
    if (!first.has(name)) first.set(name, answer.length + 1);
    answer.push(first.get(name));
  }
  return answer;
}

const m = data[0], c = data[1];
const k = [0, ...data.slice(2, 2 + c)];
let at = 2 + c;
const bangles = [];
for (let t = 0; t < m; t++) {
  const r = data[at++];
  const runs = [];
  for (let q = 0; q < r; q++, at += 2) runs.push([data[at], data[at + 1]]);
  bangles.push(runs);
}
console.log(sameBangle(k, bangles).join(" "));
