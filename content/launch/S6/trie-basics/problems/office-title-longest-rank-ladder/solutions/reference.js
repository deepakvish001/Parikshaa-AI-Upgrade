const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function longestLadder(titles) {
  const nxt = [new Map()];
  const end = [0];
  for (const title of titles) {
    let node = 0;
    for (const ch of title) {
      if (!nxt[node].has(ch)) {
        nxt[node].set(ch, nxt.length);
        nxt.push(new Map());
        end.push(0);
      }
      node = nxt[node].get(ch);
    }
    end[node] = 1;
  }
  let best = 0;
  let last = "";
  for (const title of titles) {
    let node = 0;
    let rungs = 0;
    for (const ch of title) {
      node = nxt[node].get(ch);
      rungs += end[node];
    }
    if (rungs > best || (rungs === best && title < last)) {
      best = rungs;
      last = title;
    }
  }
  return [best, last];
}

console.log(longestLadder(data.slice(1)).join(" "));
