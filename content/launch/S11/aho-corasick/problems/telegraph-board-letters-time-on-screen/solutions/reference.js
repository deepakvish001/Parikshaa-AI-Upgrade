const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function screenTime(keys, words) {
  let cap = 1;
  for (const word of words) cap += word.length;
  const go = new Int32Array(26 * cap);
  const ends = [];
  let size = 1;
  for (const word of words) {
    let u = 0;
    for (let j = 0; j < word.length; j++) {
      const slot = 26 * u + word.charCodeAt(j) - 97;
      if (go[slot] === 0) go[slot] = size++;
      u = go[slot];
    }
    ends.push(u);
  }
  const fail = new Int32Array(size);
  const order = new Int32Array(size);
  let tail = 1;
  for (let at = 0; at < tail; at++) {
    const u = order[at];
    for (let c = 0; c < 26; c++) {
      const v = go[26 * u + c];
      if (v !== 0) {
        fail[v] = u !== 0 ? go[26 * fail[u] + c] : 0;
        order[tail++] = v;
      } else if (u !== 0) {
        go[26 * u + c] = go[26 * fail[u] + c];
      }
    }
  }
  const lived = new Array(size).fill(0);
  const board = [0];
  const born = [0];
  for (let t = 0; t < keys.length; t++) {
    if (keys[t] === "<") {
      if (board.length > 1) lived[board.pop()] += t - born.pop();
    } else {
      board.push(go[26 * board[board.length - 1] + keys.charCodeAt(t) - 97]);
      born.push(t);
    }
  }
  for (let i = 1; i < board.length; i++) lived[board[i]] += keys.length - born[i];
  for (let i = size - 1; i > 0; i--) lived[fail[order[i]]] += lived[order[i]];
  return ends.map((e) => lived[e]);
}

console.log(screenTime(data[2], data.slice(3)).join(" "));
