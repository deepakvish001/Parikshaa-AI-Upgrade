const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pair i: karigar who[i] can do order what[i]. Return the number of useful lessons.
function countLessons(p, q, who, what) {
  const can = Array.from({ length: p + 1 }, () => []);
  const knows = Array.from({ length: q + 1 }, () => []);
  for (let i = 0; i < who.length; i++) {
    can[who[i]].push(what[i]);
    knows[what[i]].push(who[i]);
  }
  const holder = new Int32Array(q + 1), job = new Int32Array(p + 1), seen = new Uint8Array(q + 1);
  const place = (a) => {
    for (const b of can[a]) {
      if (seen[b]) continue;
      seen[b] = 1;
      if (!holder[b] || place(holder[b])) {
        holder[b] = a;
        job[a] = b;
        return true;
      }
    }
    return false;
  };
  let grew = true;
  while (grew) {
    grew = false;
    seen.fill(0);
    for (let a = 1; a <= p; a++) if (!job[a] && place(a)) grew = true;
  }
  const reach = (near, mine, other) => {
    const found = new Uint8Array(near.length), todo = [];
    for (let x = 1; x < near.length; x++)
      if (!mine[x]) {
        found[x] = 1;
        todo.push(x);
      }
    for (let i = 0; i < todo.length; i++)
      for (const y of near[todo[i]]) {
        const z = other[y];
        if (z && !found[z]) {
          found[z] = 1;
          todo.push(z);
        }
      }
    return todo.length;
  };
  return reach(can, job, holder) * reach(knows, holder, job);
}

const [p, q, m] = data;
const who = [], what = [];
for (let i = 0; i < m; i++) {
  who.push(data[3 + 2 * i]);
  what.push(data[4 + 2 * i]);
}
console.log(countLessons(p, q, who, what));
