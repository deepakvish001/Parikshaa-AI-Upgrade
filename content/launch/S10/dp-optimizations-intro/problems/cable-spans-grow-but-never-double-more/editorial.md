## Problem

**Find the largest total of points of a route from pole 1.**

```text
Input        Output
5            17
0 2 4 8 12
1 5 2 6 3
```

With positions 0, 2, 4, 8, 12 every span is between the previous one and its double, so all five poles are taken and the total is 17.

## Understand The Problem

- The route starts at pole 1 and only moves forward.
- A span is the difference of two positions in a row on the route.
- Points can be negative, so a longer route is not always better.

> **Note:** A pole with bad points may still be needed as a step to a good one.

## Coming Up With The Solution

### Example 1: a weaker route that goes further

Take positions 0, 4, 8, 12 with points 0, −5, 10, 100. The route 0, 8 has 10 points at position 8, but the next gap is 4, shorter than its span of 8. The route 0, 4, 8 has only 5 points there, but its last span is 4, so it goes on to 12 and reaches 105. Jumping from 0 straight to 12 gives only 100.

**Why this example?** It shows that the last span matters as much as the total. One number per pole is not enough.

### Brute force

Keep the best total for every pair of last two poles, and find it by trying every pole before them. With 1500 poles this is about 5 · 10^8 steps in Python, too slow.

### Optimal

Let `dp[j][i]` be the best total of a route ending with the span from j to i. Then `dp[i][k]` is `v[k]` plus the largest `dp[j][i]` with `d / 2 ≤ x[i] − x[j] ≤ d`, where `d = x[k] − x[i]`. Fix i and move k to the right, so d grows. The allowed span lengths also move up at both ends. Walk j from i − 1 downwards: push it into a queue of decreasing values when its span is at most d, and drop it from the front when twice its span is below d. The front is the maximum. Every j enters and leaves once, so one middle pole costs O(n). The first span is free: `dp[1][k]` is the sum of the two poles.

## Writing The Solution

Read the input, call `bestRoute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cable-spans-grow-but-never-dou-run]]

The time complexity is O(n²) and the extra space is O(n²).

Common mistake: keeping only the best route per pole. A smaller total with a better last span can win later.

**When the next step depends on the previous step, make the state the last two points, and slide a window for each middle point.**
