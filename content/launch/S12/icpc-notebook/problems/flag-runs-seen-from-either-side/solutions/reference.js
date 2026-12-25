const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function bothWays(ropes) {
  const step = [new Map()];
  const link = [-1];
  const size = [0];
  const cloneOf = (p, c, q) => {
    const k = step.length;
    step.push(new Map(step[q]));
    link.push(link[q]);
    size.push(size[p] + 1);
    for (; p >= 0 && step[p].get(c) === q; p = link[p]) step[p].set(c, k);
    link[q] = k;
    return k;
  };
  for (const rope of ropes) {
    for (const text of [rope, rope.split("").reverse().join("")]) {
      let last = 0;
      for (const c of text) {
        let q = step[last].get(c);
        if (q !== undefined) {
          last = size[q] === size[last] + 1 ? q : cloneOf(last, c, q);
          continue;
        }
        const fresh = step.length;
        step.push(new Map());
        link.push(0);
        size.push(size[last] + 1);
        let p = last;
        for (; p >= 0 && !step[p].has(c); p = link[p]) step[p].set(c, fresh);
        if (p >= 0) {
          q = step[p].get(c);
          const target = size[q] === size[p] + 1 ? q : cloneOf(p, c, q);
          link[fresh] = target;
        }
        last = fresh;
      }
    }
  }
  let total = 0;
  for (let v = 1; v < step.length; v++) total += size[v] - size[link[v]];
  return total;
}

function palindromes(ropes) {
  const length = [-1, 0];
  const back = [0, 0];
  const child = [new Map(), new Map()];
  for (const rope of ropes) {
    let last = 1;
    for (let i = 0; i < rope.length; i++) {
      const c = rope[i];
      while (i - length[last] - 1 < 0 || rope[i - length[last] - 1] !== c) last = back[last];
      if (!child[last].has(c)) {
        const node = length.length;
        let suffix = 1;
        if (length[last] >= 0) {
          let p = back[last];
          while (i - length[p] - 1 < 0 || rope[i - length[p] - 1] !== c) p = back[p];
          suffix = child[p].get(c);
        }
        length.push(length[last] + 2);
        back.push(suffix);
        child.push(new Map());
        child[last].set(c, node);
      }
      last = child[last].get(c);
    }
  }
  return length.length - 2;
}

// Return the number of different sightings.
function sightings(ropes) {
  return (bothWays(ropes) + palindromes(ropes)) / 2;
}

console.log(String(sightings(data.slice(1))));
