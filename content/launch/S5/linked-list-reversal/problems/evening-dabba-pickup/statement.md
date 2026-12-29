A dabbawala's route of `n` stops is a linked list. At stop `i` he drops `v[i]` dabbas. In the evening he rides the **same route backwards**. **For each route, print the number of dabbas at each stop in the evening order.** For example, morning `7 1 3 4 7` gives evening `7 4 3 1 7`.

Stops are numbered `1` to `n`. Stop `h` is first in the morning, and `next[i]` is the stop after `i`, or `0` if `i` is last. Follow `next` from `h`: the stop numbers do not give the order.

Write a function `reverseRoute(nxt, head)` (in Python and C: `reverse_route`) that **turns every arrow around** and returns the new first stop. Use a loop, in one pass, changing the links: do not build a new list. You may build real nodes, or use the arrays `v` and `nxt` as given, where `0` plays the role of `nullptr` / `null`.
