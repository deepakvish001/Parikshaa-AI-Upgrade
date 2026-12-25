const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// nxt[i] is the next airport of i, for i = 1..n. Return [home airports, loops].
function returnLoops(n, nxt) {
  const landing = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) landing[nxt[i]]++;
  const todo = [];
  for (let i = 1; i <= n; i++) if (landing[i] === 0) todo.push(i);
  while (todo.length) {
    const b = nxt[todo.pop()];
    landing[b]--;
    if (landing[b] === 0) todo.push(b);
  }
  let home = 0, loops = 0;
  for (let s = 1; s <= n; s++) {
    if (landing[s] <= 0) continue;
    loops++;
    let at = s;
    while (landing[at] > 0) {
      landing[at] = 0;
      home++;
      at = nxt[at];
    }
  }
  return [home, loops];
}

console.log(returnLoops(data[0], [0, ...data.slice(1)]).join(" "));
