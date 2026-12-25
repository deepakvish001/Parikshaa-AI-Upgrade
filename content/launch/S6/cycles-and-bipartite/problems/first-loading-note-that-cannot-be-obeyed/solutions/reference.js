const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fitsNotes(n, notes, k) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < k; i++) {
    const [x, y, kind] = notes[i];
    const flip = kind === "D" ? 1 : 0;
    adj[x].push([y, flip]);
    adj[y].push([x, flip]);
  }
  const van = new Int8Array(n + 1).fill(-1);
  for (let start = 1; start <= n; start++) {
    if (van[start] >= 0) continue;
    van[start] = 0;
    const stack = [start];
    while (stack.length) {
      const u = stack.pop();
      for (const [v, flip] of adj[u]) {
        const want = van[u] ^ flip;
        if (van[v] < 0) {
          van[v] = want;
          stack.push(v);
        } else if (van[v] !== want) {
          return false;
        }
      }
    }
  }
  return true;
}

// notes is a list of [x, y, kind], kind is "S" or "D".
function firstBadNote(n, notes) {
  let low = 0;
  let high = notes.length;
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (fitsNotes(n, notes, mid)) low = mid;
    else high = mid - 1;
  }
  return low < notes.length ? low + 1 : 0;
}

const n = Number(data[0]);
const notes = [];
for (let i = 0; i < Number(data[1]); i++) notes.push([Number(data[2 + 3 * i]), Number(data[3 + 3 * i]), data[4 + 3 * i]]);
console.log(firstBadNote(n, notes));
