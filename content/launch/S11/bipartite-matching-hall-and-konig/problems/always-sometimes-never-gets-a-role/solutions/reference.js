const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs holds [x, y], numbered from 1. Return [actor letters, role letters].
function castingChances(n, m, pairs) {
  const likes = Array.from({ length: n + 1 }, () => []);
  const fans = Array.from({ length: m + 1 }, () => []);
  for (const [x, y] of pairs) {
    likes[x].push(y);
    fans[y].push(x);
  }
  const roleOf = new Int32Array(n + 1);
  const actorOf = new Int32Array(m + 1);
  const place = (x, seen) => {
    for (const y of likes[x]) {
      if (seen[y]) continue;
      seen[y] = 1;
      if (!actorOf[y] || place(actorOf[y], seen)) {
        actorOf[y] = x;
        roleOf[x] = y;
        return true;
      }
    }
    return false;
  };
  for (let x = 1; x <= n; x++) place(x, new Uint8Array(m + 1));
  const letters = (adj, own, other) => {
    const out = new Uint8Array(own.length);
    const todo = [];
    for (let v = 1; v < own.length; v++)
      if (!own[v]) {
        out[v] = 1;
        todo.push(v);
      }
    while (todo.length) {
      for (const w of adj[todo.pop()]) {
        const back = other[w];
        if (back && !out[back]) {
          out[back] = 1;
          todo.push(back);
        }
      }
    }
    let text = "";
    for (let v = 1; v < own.length; v++) text += !adj[v].length ? "N" : out[v] ? "S" : "A";
    return text;
  };
  return [letters(likes, roleOf, actorOf), letters(fans, actorOf, roleOf)];
}

const pairs = [];
for (let i = 0; i < data[2]; i++) pairs.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(castingChances(data[0], data[1], pairs).join("\n"));
