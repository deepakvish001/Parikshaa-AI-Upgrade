The new school bus at Ramgarh has a strange route plan. Every stop has a small board that says only one thing: the stop the bus goes to **next**. Some boards say `0`, which means "after this stop, go back to the depot". Stops are numbered `1` to `n`, and a board can point to any stop: one with a bigger number, a smaller number, or even the same stop.

`h` is the stop where the bus starts. For every stop `i`, `next[i]` is the stop after `i`, or `0` for the depot.

Pappu bhaiya, the driver, wants to know before he starts: will he ever reach the depot, or will he go round the same stops forever?

**For each route map, print `YES` if the bus starting at `h` goes round forever, and `NO` if it reaches the depot.**

Write a function `hasLoop(nxt, head)` that returns `true` for a loop. Use `O(1)` extra memory: two markers that follow the route, not a "visited" array. You may build real nodes with pointers or references, or work on the arrays as the input gives them; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** The loop does not have to pass through `h`. The bus may drive past a few stops first and only then start going round. Stops that the bus never reaches do not matter, even if their boards form a loop.
