A trek has `n` posts in walking order. Post `i` is at height `h[i]`. Your group plans where to halt. The route **must halt at post 1** (base camp) **and at post `n`** (the summit hut). Halts follow the walking order, and every halt must be **strictly higher** than the halt before it.

**Find a route with the most halts, and print the post numbers of its halts.** If several routes have the most halts, take the one whose first halt that differs has the **smaller post number**. If no route is possible, print `-1`.

Write the function `bestRoute(n, h)` (in Python and C: `best_route`) that returns the post numbers of the halts.
