## Problem

**Cut the line into lots of at most K orders so that the dyeing bill is smallest.**

```text
Input    Output
5 3 10   59
2 5
3 1
4 4
1 2
5 6
```

Order 2 has a rate of only 1, so a lot starts there, and it takes order 3 along. Order 4 starts the last lot at rate 2.

## Understand The Problem

- Only the first slip of a lot sets its rate.
- A lot has at most K orders, so old starts stop being allowed.
- The fixed charge rewards long lots.

> **Note:** The rates come in no order, and the oldest allowed start changes with i.

## Coming Up With The Solution

### Example 1: a cheap slip followed by dear ones

Take K = 2, F = 0 and orders (1 m, rate 1), (5 m, rate 10), (5 m, rate 10). The first lot takes orders 1 and 2 for 6. Order 3 pays 50. The total is 56.

**Why this example?** The cheap rate cannot reach order 3, because it is outside the lot limit.

### Brute force

Try every way of cutting the lots; there are 2^(n−1) of them, and even the simple DP takes n times K steps.

### Optimal

With `P` the running metres, `dp[i] = F + min(r[j+1] · P[i] + dp[j] − r[j+1] · P[j])` for j from i−K to i−1. Each j is a line. Put the lines into a segment tree over j; when a node has all its lines, sort them by slope and keep the lower envelope. The window splits into O(log n) nodes. P only grows, so each node keeps a pointer that moves forward.

## Writing The Solution

Read the input, call `minDyeCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-dye-lots-first-order-ra-run]]

The time complexity is O(n log² n) and the extra space is O(n log n).

Common mistake: using one queue for the hull, which needs slopes to arrive in order, or forgetting to drop old lines.

**A lower envelope cannot forget lines, but a tree of envelopes can ask only for the lines inside a window.**
