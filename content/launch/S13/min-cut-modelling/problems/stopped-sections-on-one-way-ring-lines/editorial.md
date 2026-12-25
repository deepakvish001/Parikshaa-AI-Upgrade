## Problem

**Count, for each budget, the ordered pairs of stops that can be cut off within it.**

```text
Input       Output
5 2 3       0 14 20
7 3 1 2 3
4 3 1 4 5
3 4 7
```

The 6 pairs inside ring 1 cost 7, all 14 others cost 4. So budget 3 allows no pair, budget 4 allows 14 and budget 7 all 20.

## Understand The Problem

- Only sections are stopped, never a whole line.
- A price belongs to a direction, from `a` to `b`.
- Pairs without any ride have price 0.

> **Note:** The price can pass 32 bits.

## Coming Up With The Solution

### Example 1: two rings with one common stop

Ring 1 goes 1 → 2 → 3 with cost 4, ring 2 goes 3 → 4 with cost 5. From 1 to 4 we stop one section of cost 4. From 4 to 1 we also pay 4, on another section.

**Why this example?** The two directions stop different sections but cost the same.

### Brute force

One flow for each ordered pair is 249500 flows. Trying all groups is 2^500.

### Optimal

A ring that leaves a group of stops must come back, so it leaves and enters equally often. Both directions of a cut cost the same. So prices are symmetric, and the cut tree works: go through the stops, cut each one from its partner, and give the later stops on its side with the same partner to it. The price of a pair is the smallest edge on its tree path. Join the edges from dear to cheap. An edge that joins groups of sizes `s` and `t` is the price of `2st` ordered pairs. Then answer budgets by binary search.

## Writing The Solution

Read the input, call `countCheapPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stopped-sections-on-one-way-ri-run]]

The time complexity is n - 1 maximum flows, then O(n log n + q log n) and the extra space is O(n + K + q), K is the sum of all k.

Common mistake: cutting every stop only from stop 1. Two stops can both be cheap to cut from stop 1, but dear to cut from each other.

**Before you run a flow for each pair, ask if the cuts are symmetric.**
