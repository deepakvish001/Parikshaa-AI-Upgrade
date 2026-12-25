const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

function twoWayRows(n, words) {
  const letters = [...new Set(words.join(""))];
  const kids = [new Map()], ends = [false];
  for (const word of words) {
    let at = 0;
    for (const ch of word) {
      if (!kids[at].has(ch)) {
        kids[at].set(ch, kids.length);
        kids.push(new Map());
        ends.push(false);
      }
      at = kids[at].get(ch);
    }
    ends[at] = true;
  }
  const start = new Array(kids.length).fill(0);
  start[0] = 1;
  const number = new Map([[start.join(""), 0]]);
  const states = [start], go = [];
  for (let s = 0; s < states.length; s++) {
    go.push([]);
    for (const ch of letters) {
      const fresh = new Array(kids.length).fill(0);
      let alive = false;
      states[s].forEach((ways, node) => {
        const to = kids[node].get(ch);
        if (ways === 0 || to === undefined) return;
        if (ends[to]) fresh[0] = Math.min(2, fresh[0] + ways);
        if (kids[to].size) fresh[to] = ways;
        alive = alive || fresh[0] > 0 || fresh[to] > 0;
      });
      if (!alive) continue;
      const key = fresh.join("");
      if (!number.has(key)) {
        number.set(key, states.length);
        states.push(fresh);
      }
      go[s].push(number.get(key));
    }
  }
  let rows = new Array(states.length).fill(0);
  rows[0] = 1;
  for (let step = 0; step < n; step++) {
    const after = new Array(states.length).fill(0);
    for (let s = 0; s < rows.length; s++) {
      if (rows[s]) for (const t of go[s]) after[t] = (after[t] + rows[s]) % MOD;
    }
    rows = after;
  }
  let answer = 0;
  states.forEach((state, s) => {
    if (state[0] === 2) answer = (answer + rows[s]) % MOD;
  });
  return answer;
}

console.log(twoWayRows(Number(data[0]), data.slice(2)));
