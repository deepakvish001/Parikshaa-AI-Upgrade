const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function shortLog(posts) {
  const log = [];
  let start = 0;
  for (let i = 0; i < posts.length; i++) {
    if (i + 1 === posts.length || posts[i + 1] !== posts[i] + 1) {
      log.push(start === i ? String(posts[i]) : posts[start] + ".." + posts[i]);
      start = i + 1;
    }
  }
  return log;
}

const log = shortLog(data.slice(1));
console.log([log.length, ...log].join("\n"));
