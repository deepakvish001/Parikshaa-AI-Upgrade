const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A queue made of two stacks. New batches go on the in-stack; the oldest batch is on top of the out-stack.
// inG = gcd of everything on the in-stack (0 when it is empty).
// outG[i] = gcd of outV[0..i], the out-stack from its bottom up to position i.
// Values are at most 10^9, so plain numbers are exact.
const inV = [];
const outV = [];
const outG = [];
let inG = 0;

function gcdOf(a, b) {
  while (b !== 0) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
}

function pushBatch(x) {
  inV.push(x);
  inG = gcdOf(inG, x);
}

function popBatch() {
  // Return the oldest batch and remove it, or -1 if the line is empty.
  if (outV.length === 0) {
    // Move everything only when the out-stack is empty; the oldest batch lands on top.
    while (inV.length > 0) {
      const x = inV.pop();
      outG.push(gcdOf(outG.length ? outG[outG.length - 1] : 0, x));
      outV.push(x);
    }
    inG = 0;
  }
  if (outV.length === 0) return -1;
  outG.pop();
  return outV.pop();
}

function lineGcd() {
  // gcd of the whole line = gcd(gcd of the in-stack, gcd of the out-stack); an empty line gives 0.
  return gcdOf(inG, outG.length ? outG[outG.length - 1] : 0);
}

const q = Number(data[0]);
const out = [];
let p = 1;
for (let i = 0; i < q; i++) {
  const op = data[p++];
  if (op === "+") pushBatch(Number(data[p++]));
  else if (op === "-") {
    const x = popBatch();
    out.push(x === -1 ? "EMPTY" : String(x));
  } else out.push(String(lineGcd()));
}
process.stdout.write(out.join("\n") + "\n");
