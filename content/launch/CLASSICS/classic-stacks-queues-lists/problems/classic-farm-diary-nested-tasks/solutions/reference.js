const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// val, after, side use entries 1..n. Return the work codes in order.
function flattenDiary(n, val, after, side) {
  const answer = [];
  const waiting = [];
  let node = 1;
  while (node) {
    answer.push(val[node]);
    if (side[node]) {
      if (after[node]) waiting.push(after[node]);
      node = side[node];
    } else if (after[node]) {
      node = after[node];
    } else {
      node = waiting.length ? waiting.pop() : 0;
    }
  }
  return answer;
}

const n = data[0];
const val = [0, ...data.slice(1, n + 1)];
const after = [0, ...data.slice(n + 1, 2 * n + 1)];
const side = [0, ...data.slice(2 * n + 1, 3 * n + 1)];
console.log(flattenDiary(n, val, after, side).join(" "));
