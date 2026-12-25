## Problem

**Pick orders in line order to make the most money after paying for every change of roller width.**

```text
Input      Output
4 2 1      20
5 8 4 6
10 9 8 7
```

Orders 1, 3 and 4 earn 25 and cost 1 + 4 to adjust, which leaves 20.

## Understand The Problem

- `h[i]` is the width needed and `w[i]` the money earned by order `i`.
- The cost is paid only between consecutive accepted orders.
- The first accepted order costs nothing to set up.

> **Note:** The last accepted order decides the current width, so it is all you need to remember.

## Coming Up With The Solution

### Example 1: a detour that does not pay

Take widths 5, 9, 5, earnings 30, 1, 30 and rate 10 each way. Printing all three costs 80 for the roller and leaves -19. Skipping the middle order gives 60.

**Why this example?** It shows that the best choice may jump over orders.

### Brute force

best[i] is w[i] plus the largest of 0 and best[j] minus the roller cost, over all earlier j. That is 5 billion pairs for 10^5 orders.

### Optimal

If h[j] is at most h[i], the value is best[j] + U·h[j] - U·h[i]. If h[j] is larger, it is best[j] - D·h[j] + D·h[i]. The part that depends on j can be stored when j is processed. A prefix maximum tree over widths serves the first side and a suffix maximum tree the second.

## Writing The Solution

Read the input, call `bestEarning`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:roller-width-changes-in-print-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using one rate for both directions, or forgetting that an order may start a new chain.

**An absolute difference in a DP splits into two ordered sides.**
