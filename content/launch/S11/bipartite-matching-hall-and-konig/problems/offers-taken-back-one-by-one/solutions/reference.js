const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs[i] = [actor, role] from 1; drops = offer numbers from 1. Return q + 1 answers.
function rolesAfterDrops(a, b, pairs, drops) {
  const adj = Array.from({ length: a }, () => []);
  const roleOf = new Int32Array(a).fill(-1);
  const owner = new Int32Array(b).fill(-1);
  const par = new Int32Array(b);
  const reached = new Uint8Array(a).fill(1);
  const seen = new Uint8Array(b);
  let size = 0;
  const st = [];
  const augment = (y) => {
    while (y >= 0) {
      const x = par[y];
      const following = roleOf[x];
      roleOf[x] = y;
      owner[y] = x;
      y = following;
    }
  };
  const step = (x, y) => {
    seen[y] = 1;
    par[y] = x;
    if (owner[y] < 0) {
      augment(y);
      return true;
    }
    reached[owner[y]] = 1;
    st.push(owner[y]);
    return false;
  };
  const grow = () => {
    while (st.length) {
      const x = st.pop();
      for (const y of adj[x]) if (!seen[y] && step(x, y)) return true;
    }
    return false;
  };
  const add = (x, y) => {
    adj[x].push(y);
    if (!reached[x] || seen[y]) return;
    st.length = 0;
    if (!step(x, y) && !grow()) return;
    size++;
    seen.fill(0);
    st.length = 0;
    for (let u = 0; u < a; u++) {
      reached[u] = roleOf[u] < 0 ? 1 : 0;
      if (reached[u]) st.push(u);
    }
    grow();
  };
  const gone = new Set(drops);
  pairs.forEach(([x, y], i) => {
    if (!gone.has(i + 1)) add(x - 1, y - 1);
  });
  const answers = [size];
  for (let i = drops.length - 1; i >= 0; i--) {
    const [x, y] = pairs[drops[i] - 1];
    add(x - 1, y - 1);
    answers.push(size);
  }
  return answers.reverse();
}

const [a, b, k] = data;
const pairs = [];
for (let i = 0; i < k; i++) pairs.push([data[4 + 2 * i], data[5 + 2 * i]]);
console.log(rolesAfterDrops(a, b, pairs, data.slice(4 + 2 * k)).join(" "));
