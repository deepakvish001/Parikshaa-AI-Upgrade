## Problem

**Dredgers add 1 more basket at each step of a route, and you answer route and subtree totals.**

```text
Input     Output
5 6       9
1 1 2 2   5
1 4 3 2   6
2 1 4     15
3 2
1 5 5 1
2 4 5
3 1
```

The trip 4 to 3 dumps 2 at gate 4, 3 at gate 2, 4 at gate 1 and 5 at gate 3. The route and subtree questions add these.

## Understand The Problem

- Counting starts at `u`, so swapping `u` and `v` changes who gets more.
- The meeting gate of the two halves gets silt once.
- Silt adds up over all trips.

> **Note:** Gates on one chain block get consecutive amounts, rising or falling, so one constant per block is not enough.

## Coming Up With The Solution

### Example 1: a bent trip

Take gates 2 and 3 under gate 1, and a trip from 2 to 3 with s = 10. Depths are 0, 1, 1. Upward, gate x gets 10 + 1 - depth: gate 2 gets 10 and gate 1 gets 11. Downward, the meeting depth is 0, so gate 3 gets 11 + 1 = 12.

**Why this example?** It shows the two formulas and that both use the depth of the start.

### Brute force

Walk each trip and add gate by gate, and walk again for questions. That is up to 30000 steps for each of 20000 queries.

### Optimal

Let l be the meeting gate. A gate x on the upward half is dep[u] - dep[x] steps from the start, so it gets (s + dep[u]) - dep[x]. On the downward half it gets (s + dep[u] - 2 dep[l]) + dep[x]. So each gate's total is C + K times its depth, and a trip adds a constant to C and 1 or -1 to K on a few chain ranges. The sum over positions is the sum of C plus the sum of K times depth. Keeping differences of C and K in Fenwick trees, together with each difference times its start, gives any prefix sum using prefix sums of depth. Heavy-first numbering keeps subtrees in one range too.

## Writing The Solution

Read the input, call `siltBaskets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:silt-baskets-grow-along-route-run]]

The time complexity is O(n + q log² n) and the extra space is O(n).

Common mistake: restarting the count at every chain block.

**A progression along a path is linear in depth, so store the two coefficients instead of the values.**
