const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [jobs, list of [i, j, k]] with boards numbered from 1, or null if they can never be equal.
function equalBoards(a) {
  const n = a.length;
  let total = 0;
  let longest = 0;
  let shortest = Infinity;
  for (const v of a) {
    total += v;
    longest = Math.max(longest, v);
    shortest = Math.min(shortest, v);
  }
  if (n === 1) return [0, []];
  if (n % 3 === 0 && total % 3 !== 0) return null;
  let low = longest;
  let high = longest + 4e9;
  while (low < high) {
    const T = Math.floor((low + high) / 2);
    const D = n * T - total;
    let over = 0;
    for (const v of a) over += Math.max(0, 3 * (T - v) - D);
    if (2 * D >= 3 * (T - shortest) && over <= D) high = T;
    else low = T + 1;
  }
  let T = low;
  let m = 0;
  let d = [];
  for (; ; T++) {
    const D = n * T - total;
    m = Math.floor(D / 3);
    d = a.map((v) => T - v);
    let odd = 0;
    let over = 0;
    for (const v of d) {
      odd += v % 2;
      over += Math.max(0, v - m);
    }
    if (D % 3 === 0 && Math.floor((T - shortest + 1) / 2) <= m && odd <= m && over <= m) break;
  }
  const big = d.map((v) => Math.max(0, v - m));
  let rest = m;
  for (const v of big) rest -= v;
  const small = new Array(n);
  for (let i = 0; i < n; i++) {
    const more = Math.min(rest, Math.floor(d[i] / 2) - big[i]);
    big[i] += more;
    rest -= more;
    small[i] = d[i] - 2 * big[i];
  }
  const pairs = [];
  let i = 0;
  let j = n - 1;
  let done = 0;
  let bad = -1;
  let need = 0;
  while (done < m) {
    if (small[i] === 0) i++;
    else if (big[j] === 0) j--;
    else {
      const k = Math.min(small[i], big[j]);
      pairs.push([i, j, k]);
      if (i === j) {
        bad = i;
        need = k;
      }
      small[i] -= k;
      big[j] -= k;
      done += k;
    }
  }
  const plan = [];
  for (const [u, v, count] of pairs) {
    let c = count;
    if (u === v) continue;
    if (need > 0 && u !== bad && v !== bad) {
      const k = Math.min(c, need);
      plan.push([bad + 1, v + 1, k]);
      plan.push([u + 1, bad + 1, k]);
      c -= k;
      need -= k;
    }
    if (c > 0) plan.push([u + 1, v + 1, c]);
  }
  return [m, plan];
}

const out = [];
let at = 1;
for (let q = 0; q < data[0]; q++) {
  const n = data[at];
  const answer = equalBoards(data.slice(at + 1, at + 1 + n));
  at += 1 + n;
  if (answer === null) {
    out.push("-1");
    continue;
  }
  out.push(`${answer[0]} ${answer[1].length}`);
  for (const line of answer[1]) out.push(line.join(" "));
}
console.log(out.join("\n"));
