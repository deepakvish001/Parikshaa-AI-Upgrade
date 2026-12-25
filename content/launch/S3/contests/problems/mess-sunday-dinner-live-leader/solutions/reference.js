const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Student who[i] now wants dish[i] (0 takes the vote back). Return the leader after each message.
function voteLeaders(n, d, who, dish) {
  // One queue of dishes for each vote count: the head has held that count the longest.
  const vote = new Int32Array(n + 1), total = new Int32Array(d + 1);
  const next = new Int32Array(d + 1), prev = new Int32Array(d + 1);
  const head = new Int32Array(n + 2), tail = new Int32Array(n + 2);
  const answer = [];
  let top = 0;
  for (let i = 0; i < who.length; i++) {
    const old = vote[who[i]];
    if (old !== dish[i]) {
      for (let side = 0; side < 2; side++) {
        const x = side === 0 ? old : dish[i];
        if (x === 0) continue;
        let c = total[x];
        if (c > 0) {
          if (prev[x]) next[prev[x]] = next[x];
          else head[c] = next[x];
          if (next[x]) prev[next[x]] = prev[x];
          else tail[c] = prev[x];
        }
        c += side === 0 ? -1 : 1;
        total[x] = c;
        if (c > 0) {
          prev[x] = tail[c];
          next[x] = 0;
          if (tail[c]) next[tail[c]] = x;
          else head[c] = x;
          tail[c] = x;
        }
        if (c > top) top = c;
        while (top > 0 && !head[top]) top--;
      }
      vote[who[i]] = dish[i];
    }
    answer.push(top ? head[top] : 0);
  }
  return answer;
}

const [n, d, q] = data;
const who = [], dish = [];
for (let i = 0; i < q; i++) {
  who.push(data[3 + 2 * i]);
  dish.push(data[4 + 2 * i]);
}
console.log(voteLeaders(n, d, who, dish).join("\n"));
