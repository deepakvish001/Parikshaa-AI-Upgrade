## Problem

**Find the earliest minute when all shepherds can be at one point, doubled.**

```text
Input    Output
4 4 2    15
1 2 10
2 3 2
3 4 3
1 4 20
1 0
4 0
```

In sample 2 the road is 5 long and the second shepherd starts 2 minutes late, so they meet after 7 half minutes.

## Understand The Problem

- The point may be inside a road.
- A leaving minute is added to every distance of that shepherd.
- `-1` means the shepherds are not all connected.

> **Note:** With whole lengths and whole minutes the answer is always a whole number of half minutes.

## Coming Up With The Solution

### Example 1: two shepherds and one road

Road of length 8, shepherds at the two ends, leaving at minutes 0 and 2. At x from the first end they arrive at x and at 2 + 8 − x. These are equal at x = 5, so the minute is 5 and the printed value is 10.

**Why this example?** Both ends give 8 or more, while the spot inside the road gives 5.

### Brute force

Try every point at every half unit of every road. Roads of length 10^9 make this impossible.

### Optimal

Run Dijkstra from each shepherd, starting at his minute. On a road from u to v, at distance x from u, shepherd i arrives at min(a_i + x, b_i + len − x). Fix which shepherds come through v: the rest come through u. Sorted by a from large to small, those before shepherd i come through v, and the best x balances a_i + x with their largest b plus len − x. That gives (a_i + B + len) / 2. Take it whenever b_i raises the maximum, and also check the villages themselves.

## Writing The Solution

Read the input, call `earliestMeeting`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shepherds-meet-anywhere-on-a-r-run]]

The time complexity is O(k · (n + m) log n + m · k log k) and the extra space is O(k · n + m).

Common mistake: looking only at villages, or using the largest arrival at u and at v from all shepherds together.

**Inside an edge, each person picks an end; sorting by one end fixes who picks which.**
