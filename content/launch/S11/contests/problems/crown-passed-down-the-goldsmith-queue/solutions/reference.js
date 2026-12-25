const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function chain(n, smith, ends) {
  const mod = 1000000007;
  const skills = [...new Set(smith.map((x) => x[0]))].sort((a, b) => a - b);
  const lower = (a, x) => {
    let lo = 0;
    let hi = a.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  let size = 1;
  while (size < skills.length) size *= 2;
  const reach = Array.from({ length: 2 * size }, () => []);
  const place = new Array(n);
  const order = [...smith.keys()].sort((a, b) => smith[a][0] + smith[a][1] - smith[b][0] - smith[b][1]);
  for (const i of order) {
    place[i] = [];
    for (let node = size + lower(skills, smith[i][0]); node; node >>= 1) {
      place[i].push(node, reach[node].length);
      reach[node].push(smith[i][0] + smith[i][1]);
    }
  }
  const top = reach.map((x) => new Int32Array(x.length + 1));
  const num = reach.map((x) => new Int32Array(x.length + 1));
  let answer = 0;
  let routes = 0;
  for (let j = 0; j < n; j++) {
    const [s, , d, v] = smith[j];
    let lo = size + lower(skills, s - d);
    let hi = size + lower(skills, s + 1);
    let best = 0;
    let ways = 0;
    const ask = (node) => {
      for (let k = reach[node].length - lower(reach[node], s); k; k &= k - 1) {
        if (top[node][k] > best) {
          best = top[node][k];
          ways = num[node][k];
        } else if (top[node][k] === best) ways = (ways + num[node][k]) % mod;
      }
    };
    for (; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) ask(lo++);
      if (hi & 1) ask(--hi);
    }
    const total = best + v;
    ends[j] = total;
    if (best === 0) ways = 1;
    if (total > answer) {
      answer = total;
      routes = ways;
    } else if (total === answer) routes = (routes + ways) % mod;
    for (let a = 0; a < place[j].length; a += 2) {
      const node = place[j][a];
      const m = reach[node].length;
      for (let k = m - place[j][a + 1]; k <= m; k += k & -k) {
        if (total > top[node][k]) {
          top[node][k] = total;
          num[node][k] = ways;
        } else if (total === top[node][k]) num[node][k] = (num[node][k] + ways) % mod;
      }
    }
  }
  return [answer, routes];
}

// smith[i] = [s, r, d, v] in queue order. Return [total, best routes modulo 1000000007, goldsmiths in all of them].
function bestCrown(n, smith) {
  const ahead = new Array(n);
  const behind = new Array(n);
  const [answer, routes] = chain(n, smith, ahead);
  const mirrored = smith.map(([s, r, d, v]) => [100001 - s, d, r, v]).reverse();
  chain(n, mirrored, behind);
  behind.reverse();
  const spans = [];
  for (let i = 0; i < n; i++)
    if (ahead[i] + behind[i] - smith[i][3] === answer) spans.push([ahead[i] - smith[i][3], ahead[i]]);
  spans.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let must = 0;
  let far = 0;
  for (let k = 0; k < spans.length; k++) {
    const [a, b] = spans[k];
    if (a >= far && (k + 1 === spans.length || spans[k + 1][0] >= b)) must++;
    far = Math.max(far, b);
  }
  return [answer, routes, must];
}

const n = data[0];
const smith = [];
for (let i = 0; i < n; i++) smith.push(data.slice(1 + 4 * i, 5 + 4 * i));
console.log(bestCrown(n, smith).join(" "));
