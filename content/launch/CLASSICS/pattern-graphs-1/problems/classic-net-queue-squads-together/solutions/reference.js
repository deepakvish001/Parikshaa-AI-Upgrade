const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function sortAll(top, after, wait) {
  const queue = [];
  for (let v = 1; v <= top; v++)
    if (wait[v] === 0) queue.push(v);
  for (let head = 0; head < queue.length; head++) {
    for (const w of after[queue[head]])
      if (--wait[w] === 0) queue.push(w);
  }
  return queue;
}

function orderPlayers(n, m, squad, rules) {
  const group = new Int32Array(n + 1);
  let groups = m;
  for (let i = 1; i <= n; i++) group[i] = squad[i - 1] === 0 ? ++groups : squad[i - 1];
  const inside = Array.from({ length: n + 1 }, () => []);
  const across = Array.from({ length: groups + 1 }, () => []);
  const insideWait = new Int32Array(n + 1);
  const acrossWait = new Int32Array(groups + 1);
  for (const [a, b] of rules) {
    if (group[a] === group[b]) {
      inside[a].push(b);
      insideWait[b]++;
    } else {
      across[group[a]].push(group[b]);
      acrossWait[group[b]]++;
    }
  }
  const players = sortAll(n, inside, insideWait);
  const blocks = sortAll(groups, across, acrossWait);
  if (players.length < n || blocks.length < groups) return [];
  const members = Array.from({ length: groups + 1 }, () => []);
  for (const p of players) members[group[p]].push(p);
  const answer = [];
  for (const block of blocks) {
    for (const player of members[block]) answer.push(player);
  }
  return answer;
}

const [n, m, k] = data;
const squad = data.slice(3, 3 + n);
const rules = [];
for (let i = 0; i < k; i++) rules.push([data[3 + n + 2 * i], data[4 + n + 2 * i]]);
const order = orderPlayers(n, m, squad, rules);
console.log(order.length ? order.join(" ") : "-1");
