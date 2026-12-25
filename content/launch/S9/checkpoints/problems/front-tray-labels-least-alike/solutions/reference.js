const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// w is the list of labels. Return the smallest risk for m = 1..n.
function trayCosts(w) {
  const child = [new Map()];
  const ends = [0];
  for (const word of w) {
    let node = 0;
    for (let i = 0; i < word.length; i++) {
      let nxt = child[node].get(word[i]);
      if (nxt === undefined) {
        nxt = child.length;
        child[node].set(word[i], nxt);
        child.push(new Map());
        ends.push(0);
      }
      node = nxt;
    }
    ends[node]++;
  }
  const cost = new Array(child.length);
  for (let node = child.length - 1; node >= 0; node--) {
    let length = ends[node];
    for (const c of child[node].values()) length += cost[c].length;
    const merged = new Float64Array(length);
    let at = ends[node];
    for (const c of child[node].values()) {
      merged.set(cost[c], at);
      at += cost[c].length;
      cost[c] = null;
    }
    merged.sort();
    if (node !== 0) for (let i = 0; i < length; i++) merged[i] += i;
    cost[node] = merged;
  }
  const answer = [];
  let total = 0;
  for (const v of cost[0]) {
    total += v;
    answer.push(total);
  }
  return answer;
}

console.log(trayCosts(data.slice(1)).join(" "));
