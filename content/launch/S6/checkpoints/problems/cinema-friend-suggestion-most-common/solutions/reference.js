const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs holds [a, b] friendships. Return [member, common friends].
function suggestFriend(n, pairs, s) {
  const friends = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of pairs) {
    friends[a].push(b);
    friends[b].push(a);
  }
  const common = new Int32Array(n + 1);
  for (const f of friends[s]) for (const x of friends[f]) common[x]++;
  common[s] = 0;
  for (const f of friends[s]) common[f] = 0;
  let best = 0;
  for (let v = 1; v <= n; v++) if (common[v] > common[best]) best = v;
  return [best, common[best]];
}

const [n, m, s] = data;
const pairs = [];
for (let i = 0; i < m; i++) pairs.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(suggestFriend(n, pairs, s).join(" "));
