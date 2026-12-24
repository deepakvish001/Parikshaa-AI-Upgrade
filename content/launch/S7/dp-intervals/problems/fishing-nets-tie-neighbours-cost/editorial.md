## Problem

**Find the least total work to tie a line of nets into one, joining only neighbours.**

```text
Input   Output
3       12
4 1 3
```

The nets are 4, 1, 3. Joining 1 and 3 costs 4, then 4 with 4 costs 8, for 12. Joining 4 and 1 first costs 5 and then 8, for 13.

## Understand The Problem

- Only neighbours can be tied, so every net you hold came from one unbroken block.
- The work of a knot is the whole weight under it.
- A heavy net is best joined late.

> **Note:** The order of the nets never changes.

## Coming Up With The Solution

### Example 1: where the lightest pair misleads

Take 3, 4, 3, 4. The lightest pairs are all 7. If you join the middle pair first you get 3, 7, 4, then 10 and 4, costing 7 + 10 + 14 = 31. Joining both outer pairs gives 7 + 7 + 14 = 28.

**Why this example?** It shows that a choice that looks cheap now can force a bad shape later.

### Brute force

Try every neighbouring pair as the next knot, again and again. That is a factorial number of orders, far too many for 300 nets.

### Optimal

Look at the last knot of a block from `i` to `j`. It joins the block `i..k` and the block `k+1..j`, and costs the total weight of `i..j`, the same for every `k`. So `dp[i][j]` is the smallest `dp[i][k] + dp[k+1][j]` plus that total. Fill blocks by length, using prefix sums for the totals. This is about 4.5 million tries.

## Writing The Solution

Read the input, call `netCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fishing-nets-tie-neighbours-co-run]]

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: always tying the lightest neighbouring pair, as if it were a heap problem where any two could be joined.

**When only neighbours merge, decide the last merge and solve both sides.**
