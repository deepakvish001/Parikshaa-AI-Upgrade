Find the cheapest three signboards that can all be wired to each other.

- There are `n` signboards and `m` pairs that can be wired.
- Using signboard `i` costs `cost[i]` rupees. The wires are free.
- The loop needs exactly **three** boards, and all three pairs among them must be on the list.

**Find the smallest total cost of such three boards.** If none exist, the answer is `-1`.

Write the function `cheapestLoop(cost, pairs)` (in Python and C: `cheapest_loop`) that returns this cost.
