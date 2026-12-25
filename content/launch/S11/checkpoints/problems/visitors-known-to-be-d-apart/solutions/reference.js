const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each note is [u, v, w]: time[u] - time[v] = w. Return the number of D-pairs after each note.
function knownPairs(n, d, notes) {
  const group = [], time = [], members = [], have = [];
  for (let x = 0; x <= n; x++) {
    group.push(x);
    time.push(0);
    members.push([x]);
    have.push(new Map([[0, 1]]));
  }
  let total = 0;
  const answer = [];
  for (const [u, v, w] of notes) {
    let big = group[u], small = group[v];
    if (big !== small) {
      let shift = time[u] - w - time[v];
      if (members[big].length < members[small].length) {
        [big, small] = [small, big];
        shift = -shift;
      }
      const target = have[big];
      for (const x of members[small]) {
        const t = time[x] + shift;
        total += target.get(t + d) || 0;
        if (d !== 0) total += target.get(t - d) || 0;
      }
      for (const x of members[small]) {
        time[x] += shift;
        group[x] = big;
        target.set(time[x], (target.get(time[x]) || 0) + 1);
        members[big].push(x);
      }
      members[small] = [];
      have[small] = null;
    }
    answer.push(total);
  }
  return answer;
}

const n = data[0], m = data[1], d = data[2];
const notes = [];
for (let k = 0; k < m; k++) notes.push(data.slice(3 + 3 * k, 6 + 3 * k));
console.log(knownPairs(n, d, notes).join("\n"));
