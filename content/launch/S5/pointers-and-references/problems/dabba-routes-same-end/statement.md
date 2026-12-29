There are `n` points numbered `1` to `n`. Point `i` has area code `val[i]` and passes a dabba on to point `nxt[i]`; `0` means `i` is a **last stop**. Two dabbas start at points `x` and `y` and follow the arrows to a last stop.

**For each test, print `YES` if both end at the same last stop, and `NO` otherwise.** "Same" means the same **point number**, not the same area code: two points can share a code. This is comparing two nodes, like `==` on two Java references, not comparing their values.

The points are nodes in arrays: `val[i]` is the value of node `i`, and `nxt[i]` its arrow, `0` as null. You may walk the arrays or build real nodes.

Write the function `lastNode(start, nxt)` (in Python and C: `last_node`) that returns the last stop reached from `start`. Then compare the two.

- Neither route loops.
- The routes can have different lengths and can join in the middle.
- `x` and `y` can be the same point, and a start can already be a last stop.
