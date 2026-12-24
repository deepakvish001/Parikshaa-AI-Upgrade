const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class HomeFeed {
  constructor(lists) {
    this.lists = lists;
    this.at = lists.map(() => 0);
    this.muted = lists.map(() => false);
    this.turns = [];
    this.head = 0;
    lists.forEach((list, i) => { if (list.length) this.turns.push(i); });
  }
  next() {
    while (this.head < this.turns.length) {
      const i = this.turns[this.head++];
      if (this.muted[i]) continue;
      const story = this.lists[i][this.at[i]++];
      if (this.at[i] < this.lists[i].length) this.turns.push(i);
      return story;
    }
    return -1;
  }
  mute(s) {
    const i = s - 1;
    if (this.muted[i]) return 0;
    this.muted[i] = true;
    return this.lists[i].length - this.at[i];
  }
}

let p = 0;
const num = () => Number(data[p++]);
const k = num();
const q = num();
const lists = [];
for (let i = 0; i < k; i++) {
  const m = num();
  const list = [];
  for (let j = 0; j < m; j++) list.push(num());
  lists.push(list);
}
const feed = new HomeFeed(lists);
const out = [];
for (let i = 0; i < q; i++) {
  if (data[p++] === "mute") out.push(feed.mute(num()));
  else out.push(feed.next());
}
console.log(out.join("\n"));
