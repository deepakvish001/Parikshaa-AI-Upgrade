## Problem

**After each change, find the maximum flow from all spare cash to all needs on two rings joined at every stop.**

```text
Input          Output
3 2            7
9 0 0 7 0      10
-4 0 2 0 5
0 -6 0 0 0
2 -4 0 3 0 5
3 7 -6 4 0 0
```

After change 1 the only giver is the first inner counter, and its road carries 7, so the answer is 7.

## Understand The Problem

- Cash may go around the ring in both directions and switch rings at any stop.
- Road limits are totals, not per trip.
- A change replaces a whole column and remains.

> **Note:** Augmenting paths after every change are far too slow. We need a form that allows updates.

## Coming Up With The Solution

### Example 1: one road between two stops

Spare 8 at stop 1, need 5 at stop 2, road limit 3 and no other road. Splitting after the giver costs 8, after the taker 5, at the road 3. The cheapest is 3.

**Why this example?** It shows that the answer is the cheapest way to separate givers from takers.

### Brute force

Run a max flow after each change. With 20000 counters and 10^4 changes this is hopeless.

### Optimal

Max flow equals min cut. Put each counter on the giver side or the taker side. A taker-side counter pays its spare cash, a giver-side counter pays its need, and a road pays its limit if its ends differ. Walking along the ring only the two sides of the current column matter, so column i is a 4×4 matrix: its own cost plus the ring roads to the next column. Min-plus products are associative, so a segment tree updates one column in O(log n). The ring closes by starting and ending in the same state: take the smallest diagonal entry.

## Writing The Solution

Read the input, call `bestDeliveries`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cash-moves-on-twin-ring-roads-run]]

The time complexity is O((n + q log n) · 64) and the extra space is O(n · 16).

Common mistake: taking the smallest of all 16 entries, which cuts the ring open.

**A thin network with updates: cut instead of flow, then matrices.**
