## Problem

**On a tree with changing values, run a capped battery along a path and report the final charge or the place of death.**

```text
Input         Output
5 4           0
2 4 -5 3 -1   -3
1 2           5
2 3
2 4
4 5
2 1 3 5 1
2 3 1 5 1
1 3 -2
2 1 5 6 6
```

In sample 1 the first probe loses charge to the cap at satellite 2, so it arrives at satellite 3 with exactly enough.

## Understand The Problem

- Both ends of the route are docked.
- The cap is applied at every satellite, not only at the end.
- Death needs a charge below 0.

> **Note:** Each question has its own capacity and start, so a stored stretch must answer for all of them. With running totals `P_i`, the charge after step i is `min(s + P_i, c + P_i - P_j)` over earlier j.

## Coming Up With The Solution

### Example 1: the cap matters

Changes 4 then -5 with capacity 3 and start 1: the charge goes to 3, then the probe dies. Without the cap it would reach 0.

**Why this example?** The same total gives a different fate when the battery is small.

### Brute force

Find the route and dock one satellite at a time. A route can hold 18000 satellites and there are 18000 questions.

### Optimal

The charge is negative at step i when `s + P_i < 0` or when some earlier `P_j - P_i > c`. So a stretch needs its total, lowest total, highest total and largest fall, and two stretches combine in constant time, including the fall from the first into the second. Heavy-light decomposition cuts the route into ranges; keep a second copy of the numbers for upward travel. Visit the segment tree nodes in travel order. At the first unsafe node go down, taking the earlier child whenever it is safe. A change updates one leaf and its ancestors.

## Writing The Solution

Read the input, call `fly_probes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:probe-hopping-with-capped-batt-run]]

The time complexity is O((n + ops · log n) · log n) and the extra space is O(n).

Common mistake: using one direction only, or applying the cap once per stretch.

**Clamped walks compose when you store prefix extremes and the largest fall.**
