const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((w) => w.length > 0).map(Number);

// One side of the trolley: books with, next to each, the biggest thickness from the bottom of this
// stack up to it. The top is the book at this end of the row.
function makeSide() {
  return { val: [], mx: [] };
}
function push(side, x) {
  side.val.push(x);
  side.mx.push(side.mx.length === 0 ? x : Math.max(side.mx[side.mx.length - 1], x));
}
function pop(side) {
  side.val.pop();
  side.mx.pop();
}
// dst is empty: move the bottom half of src (at least one book) to dst, rebuild both maxima.
function refill(src, dst) {
  const all = src.val;
  const half = (all.length + 1) >> 1;
  src.val = [];
  src.mx = [];
  for (let i = half; i < all.length; i++) push(src, all[i]);
  for (let i = half - 1; i >= 0; i--) push(dst, all[i]);
}

function runTrolley(ops) {
  const left = makeSide();
  const right = makeSide();
  const answers = [];
  for (const [code, x] of ops) {
    if (code === 1) push(left, x);
    else if (code === 2) push(right, x);
    else if (code === 3) {
      if (left.val.length === 0) refill(right, left);
      pop(left);
    } else if (code === 4) {
      if (right.val.length === 0) refill(left, right);
      pop(right);
    } else {
      let best = -1;
      if (left.mx.length > 0) best = left.mx[left.mx.length - 1];
      if (right.mx.length > 0 && right.mx[right.mx.length - 1] > best) best = right.mx[right.mx.length - 1];
      answers.push(best);
    }
  }
  return answers;
}

const q = data[0];
const ops = [];
let pos = 1;
for (let k = 0; k < q; k++) {
  const code = data[pos++];
  if (code <= 2) ops.push([code, data[pos++]]);
  else ops.push([code, 0]);
}
const answers = runTrolley(ops);
if (answers.length > 0) process.stdout.write(answers.join("\n") + "\n");
