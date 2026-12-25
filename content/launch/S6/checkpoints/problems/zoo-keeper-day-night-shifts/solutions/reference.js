const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// kinds[i - 1] is the kind of job i; rules is a list of [a, b].
function fewestShifts(n, kinds, rules) {
  const after = Array.from({ length: n + 1 }, () => []);
  const waiting = new Int32Array(n + 1);
  for (const [a, b] of rules) {
    after[a].push(b);
    waiting[b]++;
  }
  const shift = new Int32Array(n + 1);
  const queue = [];
  for (let x = 1; x <= n; x++) {
    shift[x] = kinds[x - 1] === "D" ? 1 : 2;
    if (waiting[x] === 0) queue.push(x);
  }
  for (let i = 0; i < queue.length; i++) {
    const x = queue[i];
    for (const y of after[x]) {
      const need = shift[x] + (kinds[x - 1] !== kinds[y - 1] ? 1 : 0);
      shift[y] = Math.max(shift[y], need);
      if (--waiting[y] === 0) queue.push(y);
    }
  }
  if (queue.length < n) return -1;
  return shift.reduce((a, b) => Math.max(a, b), 0);
}

const n = Number(data[0]);
const rules = [];
for (let i = 0; i < Number(data[1]); i++) rules.push([Number(data[3 + 2 * i]), Number(data[4 + 2 * i])]);
console.log(fewestShifts(n, data[2], rules));
