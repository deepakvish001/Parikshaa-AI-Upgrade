## Problem

**For each march find the first station where the water drops below 0, while station values change.**

```text
Input          Output
5 5 10         4
-3 8 -4 -9 2   -1
2 1 5          3
1 4 -2         -1
2 1 5
2 3 3
2 2 0
```

The first march goes 5, 2, 10, 6 and then below 0, so it collapses at station 4.

## Understand The Problem

- `a[i]` is the change of water at station `i`, and the tank holds at most `C`.
- Exactly 0 litres is still alive.
- A march has no effect on the next one.

> **Note:** The station values change between marches, so answers cannot be prepared once.

## Coming Up With The Solution

### Example 1: a cap that hurts

Take C = 5 and stations +9, -5, -1. From 0 litres the tank holds only 5, then 0, and the last station takes it to -1. Without the cap there would be 3 litres left.

**Why this example?** The cap is what makes a simple prefix sum wrong.

### Brute force

Walk each march station by station. That is up to 750 million steps.

### Optimal

A block of stations maps the starting water x to min(x + s, c) and needs x ≥ need. Two blocks join into one of the same shape: the sum adds, the cap is min(cL + sR, cR), and the need is max(needL, needR - sL), or impossible when even cL is below needR. A segment tree keeps these. From l, cross whole blocks while possible; in the first block that cannot be crossed, go down to the station.

## Writing The Solution

Read the input, call `longMarch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:elephant-water-tank-long-march-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: Joining blocks without checking that the capped water of the left block can satisfy the right one.

**If a block can be written as a small function that composes, a segment tree can hold it.**
