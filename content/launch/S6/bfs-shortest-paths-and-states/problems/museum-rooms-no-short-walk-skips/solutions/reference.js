const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the unavoidable rooms in walking order, or [] if room n is cut off.
function mustPass(n, doors) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of doors) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const search = (start) => {
    const d = new Int32Array(n + 1).fill(-1);
    d[start] = 0;
    const queue = [start];
    for (let h = 0; h < queue.length; h++) {
      const u = queue[h];
      for (const v of adj[u])
        if (d[v] < 0) {
          d[v] = d[u] + 1;
          queue.push(v);
        }
    }
    return d;
  };
  const one = search(1);
  const last = search(n);
  const total = one[n];
  if (total < 0) return [];
  const cnt = new Int32Array(total + 1);
  const room = new Int32Array(total + 1);
  for (let u = 1; u <= n; u++)
    if (one[u] >= 0 && one[u] + last[u] === total) {
      cnt[one[u]]++;
      room[one[u]] = u;
    }
  const answer = [];
  for (let i = 0; i <= total; i++) if (cnt[i] === 1) answer.push(room[i]);
  return answer;
}

const [n, m] = data;
const doors = [];
for (let i = 0; i < m; i++) doors.push([data[2 + 2 * i], data[3 + 2 * i]]);
const rooms = mustPass(n, doors);
console.log(rooms.length ? rooms.length + "\n" + rooms.join(" ") : "-1");
