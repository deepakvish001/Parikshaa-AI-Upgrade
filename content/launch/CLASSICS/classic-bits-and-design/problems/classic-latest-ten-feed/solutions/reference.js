const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events are [1, a], [2, a, b], [3, a, b] or [4, a]. Return one list per look.
function feed(n, events) {
  const posts = new Map();
  const follows = new Map();
  const out = [];
  let number = 0;
  for (const [kind, a, b] of events) {
    if (kind === 1) {
      if (!posts.has(a)) posts.set(a, []);
      posts.get(a).push(++number);
    } else if (kind === 2) {
      if (!follows.has(a)) follows.set(a, new Set());
      if (a !== b) follows.get(a).add(b);
    } else if (kind === 3) {
      if (follows.has(a)) follows.get(a).delete(b);
    } else {
      const lists = [];
      for (const who of [a, ...(follows.get(a) || [])]) if (posts.has(who)) lists.push(posts.get(who));
      const at = lists.map((list) => list.length - 1);
      const top = [];
      while (top.length < 10) {
        let best = -1, value = 0;
        for (let i = 0; i < lists.length; i++) {
          if (at[i] >= 0 && lists[i][at[i]] > value) {
            value = lists[i][at[i]];
            best = i;
          }
        }
        if (best < 0) break;
        top.push(value);
        at[best]--;
      }
      out.push(top);
    }
  }
  return out;
}

let at = 0;
const n = data[at++], q = data[at++];
const events = [];
for (let k = 0; k < q; k++) {
  const kind = data[at++], a = data[at++];
  events.push(kind === 2 || kind === 3 ? [kind, a, data[at++]] : [kind, a]);
}
console.log(feed(n, events).map((top) => (top.length ? top.join(" ") : "-1")).join("\n"));
