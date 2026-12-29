Find the fewest trail walks a ranger needs to visit every hut that called for help.

- Huts form a binary tree with the gate hut at the top.
- A hut has the number `1` if it has **called for help** and `0` if not.
- She starts at the gate hut and must visit **every hut that called**.
- She may walk trails up and down as often as she likes, and may **finish at any hut**.
- A trail counts once every time she walks along it.

**Return the smallest number of trail walks.**

Write the function `shortestRound(root)` (in Python and C: `shortest_round`) that returns this number. `root` is the gate hut; the tree is already built for you from the input.
