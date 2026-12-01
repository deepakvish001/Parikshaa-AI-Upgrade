const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the cadet behind cadet i (0 = none); slot n + 1 is spare and you may use it as a dummy in front of
// the head. Groups from the front have sizes 1, 2, 3, ...; reverse every full group by relinking; reverse a short
// last group only if it has an even number of cadets. Return the new head.
function turnGroups(nxt, n, head) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
