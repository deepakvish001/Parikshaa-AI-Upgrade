A market has `n` shop signboards. For Diwali, the committee wants to run one loop of lights through exactly **three** of them. Only `m` pairs of signboards are close enough to be wired to each other, so all three pairs among the chosen boards must be on that list.

Using signboard `i` in the loop costs `cost[i]` rupees. The wires are free.

**Find the smallest total cost of three signboards that can form a loop.** If no three signboards can, the answer is `-1`.

Write the function `cheapestLoop(cost, pairs)` (in Python and C: `cheapest_loop`) that returns this cost.
