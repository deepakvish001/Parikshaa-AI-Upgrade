const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// names[i] and score[i] describe place i. Return one number per place.
function lettersNeeded(k, names, score) {
  const order = names.map((_, i) => i);
  order.sort((a, b) => score[b] - score[a] || (names[a] < names[b] ? -1 : 1));
  const child = [new Map()];
  const count = [0];
  const answer = new Array(names.length).fill(-1);
  for (const i of order) {
    let node = 0;
    let best = -1;
    if (count[0] < k) best = 0;
    count[0]++;
    for (let depth = 1; depth <= names[i].length; depth++) {
      const letter = names[i][depth - 1];
      let next = child[node].get(letter);
      if (next === undefined) {
        next = child.length;
        child[node].set(letter, next);
        child.push(new Map());
        count.push(0);
      }
      node = next;
      if (best < 0 && count[node] < k) best = depth;
      count[node]++;
    }
    answer[i] = best;
  }
  return answer;
}

const n = Number(data[0]);
const k = Number(data[1]);
const names = [];
const score = [];
for (let i = 0; i < n; i++) {
  names.push(data[2 + 2 * i]);
  score.push(Number(data[3 + 2 * i]));
}
console.log(lettersNeeded(k, names, score).join(" "));
