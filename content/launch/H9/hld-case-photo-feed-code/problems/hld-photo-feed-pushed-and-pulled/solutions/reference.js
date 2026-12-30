class Feed {
  constructor(limit) {
    this.limit = limit;
    this.names = new Map(); // name -> what is known of this person or maker
    this.makerOf = new Map(); // id -> maker, only for posts that are not deleted
  }

  /** pushed: ids written into this person's list; kept: ids in the maker's own list. Both old to new. */
  of(name) {
    if (!this.names.has(name)) this.names.set(name, { followers: new Set(), following: new Set(), pushed: [], kept: [] });
    return this.names.get(name);
  }

  follow(person, maker) {
    this.of(maker).followers.add(person);
    this.of(person).following.add(maker);
  }

  unfollow(person, maker) {
    this.of(maker).followers.delete(person);
    this.of(person).following.delete(maker);
  }

  post(maker, pid) {
    this.makerOf.set(pid, maker);
    const { followers, kept } = this.of(maker);
    if (followers.size >= this.limit) {
      kept.push(pid);
      return 0;
    }
    for (const person of followers) this.of(person).pushed.push(pid);
    return followers.size;
  }

  delete(pid) {
    return this.makerOf.delete(pid);
  }

  page(person, before, size) {
    const { following, pushed } = this.of(person);
    const found = [];
    for (const ids of [pushed, ...[...following].map((maker) => this.of(maker).kept)]) {
      // No list can give more than size posts to the page.
      let taken = 0;
      for (let i = ids.length - 1; i >= 0 && taken < size; i--) {
        if ((before > 0 && ids[i] >= before) || !following.has(this.makerOf.get(ids[i]))) continue;
        found.push(ids[i]);
        taken += 1;
      }
    }
    return found.sort((a, b) => b - a).slice(0, size);
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const feed = new Feed(Number(lines[1]));
  const out = [];
  for (const line of lines.slice(2)) {
    const [word, ...rest] = line.split(" ");
    if (word === "follow") {
      feed.follow(rest[0], rest[1]);
    } else if (word === "unfollow") {
      feed.unfollow(rest[0], rest[1]);
    } else if (word === "post") {
      out.push(`post ${rest[1]} ${feed.post(rest[0], Number(rest[1]))}`);
    } else if (word === "delete") {
      out.push(`delete ${rest[0]} ${feed.delete(Number(rest[0])) ? "yes" : "no"}`);
    } else {
      out.push(`${rest[0]}: ${feed.page(rest[0], Number(rest[1]), Number(rest[2])).join(" ") || "-"}`);
    }
  }
  console.log(out.join("\n"));
}

main();
