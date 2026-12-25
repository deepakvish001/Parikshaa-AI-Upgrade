const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads holds [u, v, w]. Return one value for each post, in order.
function nearestPost(n, posts, roads) {
  // TODO: your code here
  return new Array(posts.length).fill(-1);
}

// read the input, solve, print
