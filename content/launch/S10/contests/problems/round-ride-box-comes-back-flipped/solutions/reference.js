const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lanes[i] = [u, v, r]. Return a string of n characters, '0' or '1'.
function flipJunctions(n, lanes) {
  const m = lanes.length;
  const head = new Int32Array(n + 1).fill(-1);
  const nxt = new Int32Array(m);
  const num = new Int32Array(n + 1);
  const low = new Int32Array(n + 1);
  const comp = new Int32Array(n + 1);
  const mark = new Int32Array(n + 1);
  for (let e = 0; e < m; e++) {
    nxt[e] = head[lanes[e][0]];
    head[lanes[e][0]] = e;
  }
  const stack = [];
  const call = [];
  let timer = 0;
  let groups = 0;
  for (let start = 1; start <= n; start++) {
    if (num[start]) continue;
    num[start] = low[start] = ++timer;
    stack.push(start);
    call.push(start);
    while (call.length) {
      const at = call[call.length - 1];
      const e = head[at];
      if (e !== -1) {
        head[at] = nxt[e];
        const to = lanes[e][1];
        if (!num[to]) {
          num[to] = low[to] = ++timer;
          mark[to] = mark[at] ^ lanes[e][2];
          stack.push(to);
          call.push(to);
        } else if (!comp[to]) {
          low[at] = Math.min(low[at], num[to]);
        }
      } else {
        call.pop();
        if (call.length) {
          const up = call[call.length - 1];
          low[up] = Math.min(low[up], low[at]);
        }
        if (low[at] === num[at]) {
          groups++;
          for (;;) {
            const x = stack.pop();
            comp[x] = groups;
            if (x === at) break;
          }
        }
      }
    }
  }
  const flips = new Uint8Array(groups + 1);
  for (const [u, v, r] of lanes) {
    if (comp[u] === comp[v] && (mark[u] ^ r) !== mark[v]) flips[comp[u]] = 1;
  }
  const answer = [];
  for (let x = 1; x <= n; x++) answer.push(flips[comp[x]] ? "1" : "0");
  return answer.join("");
}

const n = data[0];
const lanes = [];
for (let i = 0; i < data[1]; i++) lanes.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(flipJunctions(n, lanes));
