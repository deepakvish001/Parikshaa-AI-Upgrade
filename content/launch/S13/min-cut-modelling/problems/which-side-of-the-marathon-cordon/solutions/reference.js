const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Flow {
  constructor(n) {
    this.first = new Int32Array(n).fill(-1);
    this.next = [];
    this.to = [];
    this.cap = [];
  }
  half(u, v, c) {
    this.to.push(v);
    this.cap.push(c);
    this.next.push(this.first[u]);
    this.first[u] = this.to.length - 1;
  }
  add(u, v, c, back) {
    this.half(u, v, c);
    this.half(v, u, back);
  }
  run(s, t) {
    const { first, next, to, cap } = this;
    const level = new Int32Array(first.length);
    let total = 0;
    while (true) {
      level.fill(-1);
      level[s] = 0;
      const line = [s];
      for (let i = 0; i < line.length && level[t] < 0; i++) {
        const u = line[i];
        for (let e = first[u]; e !== -1; e = next[e]) {
          if (cap[e] > 0 && level[to[e]] < 0) {
            level[to[e]] = level[u] + 1;
            line.push(to[e]);
          }
        }
      }
      if (level[t] < 0) return total;
      const at = first.slice();
      const path = [];
      let u = s;
      while (true) {
        if (u === t) {
          let push = Infinity;
          for (const e of path) push = Math.min(push, cap[e]);
          total += push;
          let cut = 0;
          for (let i = path.length - 1; i >= 0; i--) {
            cap[path[i]] -= push;
            cap[path[i] ^ 1] += push;
            if (cap[path[i]] === 0) cut = i;
          }
          u = to[path[cut] ^ 1];
          path.length = cut;
          continue;
        }
        let e = at[u];
        while (e !== -1 && !(cap[e] > 0 && level[to[e]] === level[u] + 1)) e = next[e];
        at[u] = e;
        if (e !== -1) {
          path.push(e);
          u = to[e];
        } else if (path.length === 0) {
          break;
        } else {
          level[u] = -1;
          u = to[path.pop() ^ 1];
        }
      }
    }
  }
}

// each road is [u, v, c]; each question is [u, v]. Return the array of answers.
function cordonQuestions(n, roads, questions) {
  const flow = new Flow(n + 1);
  for (const [u, v, c] of roads) flow.add(u, v, c, 0);
  flow.run(1, n);
  const { first, next, to, cap } = flow;
  const reach = [null];
  for (let start = 1; start <= n; start++) {
    const seen = new Uint8Array(n + 1);
    seen[start] = 1;
    const todo = [start];
    while (todo.length > 0) {
      const u = todo.pop();
      for (let e = first[u]; e !== -1; e = next[e]) {
        if (cap[e] > 0 && !seen[to[e]]) {
          seen[to[e]] = 1;
          todo.push(to[e]);
        }
      }
    }
    reach.push(seen);
  }
  return questions.map(([u, v]) => {
    if (reach[u][v] || reach[1][v] || reach[u][n]) return "NEVER";
    return reach[1][u] && reach[v][n] ? "ALWAYS" : "SOMETIMES";
  });
}

const [n, m, q] = data;
const roads = [];
for (let i = 0, p = 3; i < m; i++, p += 3) roads.push([data[p], data[p + 1], data[p + 2]]);
const questions = [];
for (let i = 0, p = 3 + 3 * m; i < q; i++, p += 2) questions.push([data[p], data[p + 1]]);
console.log(cordonQuestions(n, roads, questions).join("\n"));
