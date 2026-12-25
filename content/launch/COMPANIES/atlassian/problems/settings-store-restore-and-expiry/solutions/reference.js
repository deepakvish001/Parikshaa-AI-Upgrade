const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// commands[i] is [name, a, b, c] of command i + 1. Return the printed answers as strings.
function runStore(commands) {
  const q = commands.length;
  const first = new Int32Array(q + 1), nxt = new Int32Array(q + 1), fen = new Int32Array(q + 2);
  for (let i = q; i >= 1; i--) {
    const p = commands[i - 1][0] === "RESTORE" ? commands[i - 1][1] : i - 1;
    nxt[i] = first[p];
    first[p] = i;
  }
  const store = new Map(), old = new Array(q + 1), answers = new Array(q + 1);
  const add = (at, d) => {
    for (; at <= q + 1; at += at & -at) fen[at] += d;
  };
  const stack = [0];
  while (stack.length) {
    let node = stack.pop();
    if (node < 0) {
      node = -node;
      const key = commands[node - 1][1];
      add(store.get(key)[1], -1);
      if (old[node] === undefined) store.delete(key);
      else {
        store.set(key, old[node]);
        add(old[node][1], 1);
      }
      continue;
    }
    if (node > 0) {
      const [name, a, b, c] = commands[node - 1];
      const hit = store.get(a);
      if (name === "SET") {
        old[node] = hit;
        if (hit !== undefined) add(hit[1], -1);
        const until = Math.min(node + c, q + 1);
        store.set(a, [b, until]);
        add(until, 1);
        stack.push(-node);
      } else if (name === "GET") {
        answers[node] = hit !== undefined && hit[1] > node ? String(hit[0]) : "NONE";
      } else if (name === "COUNT") {
        let gone = 0;
        for (let at = node; at > 0; at &= at - 1) gone += fen[at];
        answers[node] = String(store.size - gone);
      }
    }
    for (let child = first[node]; child; child = nxt[child]) stack.push(child);
  }
  return answers.filter((x) => x !== undefined);
}

let at = 0;
const q = Number(data[at++]);
const commands = [];
for (let i = 0; i < q; i++) {
  const name = data[at++];
  const need = name === "SET" ? 3 : name === "COUNT" ? 0 : 1;
  const args = [0, 0, 0];
  for (let j = 0; j < need; j++) args[j] = Number(data[at++]);
  commands.push([name, ...args]);
}
console.log(runStore(commands).join("\n"));
