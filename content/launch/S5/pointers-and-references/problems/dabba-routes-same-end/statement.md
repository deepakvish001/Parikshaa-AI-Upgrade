In Mumbai, a tiffin dabba changes hands many times between a home and an office. There are `n` hand-off points, numbered `1` to `n`. Point `i` has an area code `val[i]`, and it sends every dabba on to point `nxt[i]`. If `nxt[i]` is `0`, point `i` is a **last stop**: the dabba is delivered there.

Two dabbas start at points `x` and `y`. Each one follows the arrows until it reaches a last stop.

**For each test, print `YES` if the two dabbas end at the same last stop, and `NO` otherwise.**

"The same last stop" means the same **point number**, not the same area code. Two different points can share an area code, the way two offices in one area share a PIN code. This is the difference between comparing two nodes and comparing their values, like `==` on two Java references.

The points are nodes kept in arrays: `val[i]` is the value of node `i`, and `nxt[i]` is its arrow, with `0` as null. You may walk the arrays, or build real nodes with pointers (C++) or references (Java).

Write the function `lastNode(start, nxt)` (in Python and C: `last_node`). It returns the number of the last stop reached from `start`. Then compare the two last stops.

Some facts to keep in mind:

- The route from `x` and the route from `y` never loop.
- The routes can have different lengths, and they can join somewhere in the middle.
- `x` and `y` can be the same point, and a start can already be a last stop.
