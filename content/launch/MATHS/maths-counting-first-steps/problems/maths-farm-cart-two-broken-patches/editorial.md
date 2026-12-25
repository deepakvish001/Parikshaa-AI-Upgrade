## Problem

**For each day count the right and down routes that avoid two plots.**

```text
Input     Output
3 3 3     1 3 0
2 2 1 3
1 2 1 2
1 2 2 1
```

The 3 by 3 farm has C(4, 2) = 6 routes. On day 1, 4 of them use (2, 2) and 1 uses (1, 3), and none uses both, so 6 - 4 - 1 = 1.

## Understand The Problem

- The cart only moves right or down.
- Each day stands alone with its own two plots.
- The two plots may be the same.

> **Note:** Counts are huge, so they are taken modulo 1000000007.

## Coming Up With The Solution

### Example 1: one plot in a 3 by 4 farm

A 3 by 4 farm has C(5, 2) = 10 routes. Through plot (2, 2) go C(2, 1) = 2 routes to it times C(3, 1) = 3 routes from it, 6 routes. So 4 routes avoid it.

**Why this example?** It shows the product rule for going through a plot, the step that all the other terms repeat.

### Brute force

Fill the grid for each day. A field of 100000 by 100000 has 10^10 plots, far too many even for one day.

### Optimal

A route is a word of h - 1 down and w - 1 right moves, so a stretch with d downs and r rights can be walked in C(d + r, d) ways. Count all routes, take away the ones through A and through B, and add back the ones through both, because they were taken away twice. Only the order A then B, or B then A, can exist, and the other term is zero by itself. If A equals B, take it away once.

## Writing The Solution

Read the input, call `cartRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-farm-cart-two-broken-pat-run]]

The time complexity is O(h + w + q) and the extra space is O(h + w).

Common mistake: adding back only the order A then B, when the input may give the later plot first.

**Leave out what is bad, and add back what you left out twice.**
