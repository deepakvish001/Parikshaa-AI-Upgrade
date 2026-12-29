A bus route is given as "next stop" links. Stops are numbered `1` to `n`; `next[i]` is the stop after `i`, or `0` for the depot, and it can point to any stop, even `i` itself. The bus starts at stop `h`.

**For each route map, print `YES` if the bus goes round forever, and `NO` if it reaches the depot.**

Write a function `hasLoop(nxt, head)` that returns `true` for a loop. Use `O(1)` extra memory: two markers that follow the route, not a "visited" array. You may build real nodes, or work on the arrays as given; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** The loop does not have to pass through `h`. Stops that the bus never reaches do not matter, even if they form a loop.
