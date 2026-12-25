const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a is the level order, -1 for no child
function build(a) {
  const make = (val) => ({ val, left: null, right: null });
  const root = make(a[0]);
  const q = [root];
  let i = 1;
  for (let h = 0; h < q.length; h++) {
    const node = q[h];
    if (i < a.length && a[i] !== -1) q.push((node.left = make(a[i])));
    i++;
    if (i < a.length && a[i] !== -1) q.push((node.right = make(a[i])));
    i++;
  }
  return root;
}

// Return the fewest child swaps that turn the first tree into the second, or -1.
function fewestSwaps(first, second) {
  const BIG = 1000000;
  function cost(a, b) {
    if (!a || !b) return a === b ? 0 : BIG;
    if (a.val !== b.val) return BIG;
    const keep = cost(a.left, b.left) + cost(a.right, b.right);
    const turn = 1 + cost(a.left, b.right) + cost(a.right, b.left);
    return Math.min(keep, turn, BIG);
  }
  const answer = cost(first, second);
  return answer >= BIG ? -1 : answer;
}

let pos = 0;
const firstM = data[pos++];
const first = build(data.slice(pos, pos + firstM));
pos += firstM;
const secondM = data[pos++];
const second = build(data.slice(pos, pos + secondM));
pos += secondM;
console.log(String(fewestSwaps(first, second)));
