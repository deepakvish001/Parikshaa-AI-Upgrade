Find the largest total you can collect while crossing a grid of jars column by column.

There are `m` aisles (columns) side by side, each with `n` shelves from top to bottom. Every shelf holds one jar with a **taste value**, which can be negative (a spoiled jar that must be taken anyway).

- Start at the **top shelf of the first aisle** and finish at the **bottom shelf of the last aisle**.
- In each aisle, walk **up or down** from the shelf where you entered to the shelf where you leave. You take every jar on the way, both ends included.
- In one aisle you may walk at most `k` shelves: the leaving shelf is at most `k` away from the entering shelf.
- Then step right into the next aisle, on the same shelf. You never go back to an aisle.

It is promised that `n - 1 ≤ k · m`, so the trip is always possible.

**Return the largest total taste value.**

Write the function `bestGather(shelves, k)` (in Python and C: `best_gather`) that returns it.
