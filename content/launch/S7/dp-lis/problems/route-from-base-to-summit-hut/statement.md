Find the longest strictly rising chain that starts at the first element and ends at the last, and print its positions.

There are `n` posts in walking order, and post `i` is at height `h[i]`. The route **must halt at post 1 and at post `n`**. Halts follow the walking order, and every halt must be **strictly higher** than the halt before it.

**Find a route with the most halts, and print the post numbers of its halts.** If several routes have the most halts, take the one whose first halt that differs has the **smaller post number**. If no route is possible, print `-1`.

Write the function `bestRoute(n, h)` (in Python and C: `best_route`) that returns the post numbers of the halts.
