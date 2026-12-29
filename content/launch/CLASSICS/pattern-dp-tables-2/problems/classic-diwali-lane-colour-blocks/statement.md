Paint the blank houses of a lane as cheaply as possible so that it has exactly `t` colour blocks.

- There are `n` houses in a row and `m` colours, numbered `1` to `m`.
- Some houses are already painted and keep their colour. The others are blank (`0`) and must each get one colour.
- Painting blank house `i` with colour `c` costs `cost[i][c]` rupees.
- A **block** is a longest stretch of neighbouring houses with the same colour. The lane must have **exactly `t` blocks**.

**Find the smallest total cost.** If it cannot be done, the answer is `-1`.

Write the function `minCost(t, colour, cost)` (in Python and C: `min_cost`) that returns this cost.
