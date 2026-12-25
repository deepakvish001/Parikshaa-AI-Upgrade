## Problem

**Order all stations so that the used tracks are broad gauge first and metre gauge after.**

```text
Input   Output
5       1 4 3 5 2
B
MM
BMB
MMBM
```

In the order 1 4 3 5 2 the tracks 1-4, 4-3 and 3-5 are broad and only the last one, 5-2, is metre, so the wheels change once.

## Understand The Problem

- `rows[i - 2][j - 1]` is the gauge of the track between stations `j` and `i`.
- Every pair of stations has a track, so any order can be driven; only the gauges matter.
- Either part of the tour may be empty.

> **Note:** The answer is not unique. A checker accepts any correct order.

## Coming Up With The Solution

### Example 1: adding one station to a good order

Say the order is 1 2 3 with tracks 1-2 broad and 2-3 metre, so the change point is station 2. A new station 4 arrives. If track 2-4 is broad, write 1 2 4 3: track 2-4 is B and whatever 4-3 is, nothing but M could follow it. If track 2-4 is metre, write 1 4 2 3.

**Why this example?** It shows that one look at one track is enough to place a new station.

### Brute force

Try all orders and test each. That is n factorial orders, hopeless beyond about 10 stations.

### Optimal

Build the order by induction. One station is a good order. Keep the index where B changes to M. For each new station v, look at the track to the station s there, and put v after s (B) or before s (M). Then move the index: after inserting behind s it moves one or two steps; after inserting in front it may step back.

## Writing The Solution

Read the input, call `tourOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-broad-gauge-first-line-run]]

The time complexity is O(n^2) and the extra space is O(n^2).

Common mistake: inserting in the right place but forgetting that the change point moves.

**To prove something exists, show how to grow it by one.**
