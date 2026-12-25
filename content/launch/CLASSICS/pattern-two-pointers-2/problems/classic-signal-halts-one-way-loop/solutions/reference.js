const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Next halt of the walk from x, or -1 if the walk has to stop there.
function jumpFrom(step, x, forward) {
  if (x < 0) return -1;
  const n = step.length;
  const y = (((x + step[x]) % n) + n) % n;
  if (y === x || step[y] === 0 || step[y] > 0 !== forward) return -1;
  return y;
}
function hasOneWayLoop(step) {
  const n = step.length;
  for (let i = 0; i < n; i++) {
    if (step[i] === 0) continue;
    const forward = step[i] > 0;
    let slow = i;
    let fast = i;
    while (true) {
      slow = jumpFrom(step, slow, forward);
      fast = jumpFrom(step, jumpFrom(step, fast, forward), forward);
      if (slow < 0 || fast < 0) break;
      if (slow === fast) return true;
    }
    let x = i;
    while (step[x] !== 0 && step[x] > 0 === forward) {
      const y = (((x + step[x]) % n) + n) % n;
      step[x] = 0;
      x = y;
    }
  }
  return false;
}

let pos = 1;
const out = [];
for (let c = 0; c < data[0]; c++) {
  const n = data[pos];
  const step = data.slice(pos + 1, pos + 1 + n);
  pos += 1 + n;
  out.push(hasOneWayLoop(step) ? "YES" : "NO");
}
console.log(out.join("\n"));
