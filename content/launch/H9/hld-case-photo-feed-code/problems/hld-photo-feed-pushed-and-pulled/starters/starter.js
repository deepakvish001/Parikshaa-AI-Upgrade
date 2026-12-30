class Feed {
  constructor(limit) {
    // TODO: the lists of the people and of the makers
  }

  follow(person, maker) {
  }

  unfollow(person, maker) {
  }

  post(maker, pid) {
    return 0;
  }

  delete(pid) {
    return false;
  }

  page(person, before, size) {
    return [];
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
