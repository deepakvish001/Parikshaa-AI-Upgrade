const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs[i] is [u, v]. Return the ring.
function danceRing(n, pairs) {
  const friends = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of pairs) {
    friends[u].push(v);
    friends[v].push(u);
  }
  const place = new Int32Array(n + 1).fill(-1);
  const looked = new Int32Array(n + 1);
  const path = [1];
  place[1] = 0;
  for (;;) {
    const last = path[path.length - 1];
    const row = friends[last];
    let i = looked[last];
    while (i < row.length && place[row[i]] >= 0) i++;
    looked[last] = i;
    if (i === row.length) break;
    place[row[i]] = path.length;
    path.push(row[i]);
  }
  let first = path.length;
  for (const v of friends[path[path.length - 1]]) first = Math.min(first, place[v]);
  return path.slice(first);
}

const pairs = [];
for (let i = 0; i < data[1]; i++) pairs.push([data[2 + 2 * i], data[3 + 2 * i]]);
const ring = danceRing(data[0], pairs);
console.log(ring.length);
console.log(ring.join(" "));
