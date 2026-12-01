Every morning Raju, a dabbawala in Dadar, carries tiffins along a fixed route of `n` stops. The stops are numbered `1` to `n`. Stop `h` is the first stop of the morning, and for every stop `i`, `next[i]` is the stop Raju visits after stop `i`, or `0` if stop `i` is the last one. At stop `i` he drops `v[i]` dabbas.

In the evening Raju collects the empty dabbas. He rides the **same route backwards**: he starts at the last stop of the morning and ends at the first one.

For example, if the morning route visits stops with `7 1 3 4 7` dabbas, in that order, then the evening route visits them in the order `7 4 3 1 7`.

You get several routes. **For each route, print the number of dabbas at each stop in the evening order.**

Write a function `reverseRoute(nxt, head)` (in Python and C: `reverse_route`) that **turns every arrow of the route around** and returns the new first stop. Do it with a loop, in one pass, by changing the links: do not build a new list. You may build real nodes with pointers or references, or use the arrays `v` and `nxt` as the input gives them, where `0` plays the role of `nullptr` / `null`.

> **Note:** The stop numbers do not tell you the order. Stop `1` is not always first. Follow `next` from `h`.
