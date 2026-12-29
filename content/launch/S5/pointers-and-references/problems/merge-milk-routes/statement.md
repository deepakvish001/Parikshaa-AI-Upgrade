There are `n` milk packets numbered `1` to `n`, packet `i` with delivery time `time[i]` in minutes after midnight (`1` to `1440`). They form **route A** and **route B**, two linked lists, each already in time order. `a` and `b` are their first packets, and `next[i]` is the packet after `i` on its route, or `0` if last. One route can be empty (`0`), but not both.

**Merge them into one route in time order and print the packet numbers in order.** On the **same time, the packet from route A goes first**. When one route runs out, the rest of the other follows.

Write a function `mergeRoutes(tm, nxt, a, b)` (in Python and C: `merge_routes`) that **relinks the packets**, without copying them into a new list, and returns the first packet. You may use real nodes, or the arrays as given, where `0` plays the role of `nullptr` / `null`.

> **Note:** Keep a pointer `tail` to the last packet of the new route, starting at a dummy. Each step links one packet behind `tail` and moves `tail`. At the end, one link joins the leftover route.
