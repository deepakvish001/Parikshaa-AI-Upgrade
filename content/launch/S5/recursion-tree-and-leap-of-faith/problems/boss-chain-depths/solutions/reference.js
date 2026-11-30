const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A boss chain can be 100000 people long, and Node's default stack holds only about 10^4
// frames. So this reference is iterative: climb with a loop, remember the people passed in an
// array (our own call stack), then fill their levels on the way back.
function levelOf(i, boss, level) {
  const path = [];
  let x = i;
  // Going down the "calls": climb until a top boss is passed or a level is known.
  while (x !== 0 && level[x] === 0) {
    path.push(x);
    x = boss[x];
  }
  // Base case: above a top boss the level is 0; a known level is used as it is.
  let known = x === 0 ? 0 : level[x];
  // Coming back up: pop the highest person first and add 1 each time.
  while (path.length > 0) {
    const y = path.pop();
    known = known + 1;
    level[y] = known;
  }
  return level[i];
}

const n = Number(data[0]);
const boss = new Int32Array(n + 1);
for (let i = 1; i <= n; i++) boss[i] = Number(data[i]);
const level = new Int32Array(n + 1); // 0 means "not known yet"
const out = [];
let deepest = 0;
for (let i = 1; i <= n; i++) {
  const d = levelOf(i, boss, level);
  out.push(String(d));
  if (d > deepest) deepest = d;
}
process.stdout.write(out.join(" ") + "\n" + String(deepest) + "\n");
