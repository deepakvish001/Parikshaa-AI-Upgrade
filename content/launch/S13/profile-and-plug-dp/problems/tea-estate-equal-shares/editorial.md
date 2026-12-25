## Problem

**Divide all beds into connected shares of `k` beds, with the cheapest fences between shares.**

```text
Input   Output
2 3 3   4
...
...
1 5
4 2
6 1 3
```

Two shares of 3 beds are possible in three ways. The best one pays 1, 1 and 2, so the answer is 4.

## Understand The Problem

- A fence is paid only between two beds of different shares.
- Rocks belong to no share.
- If a bed cannot be used in a full share, the answer is `-1`.

> **Note:** Prices are never negative. This removes one hard check, as the steps show.

## Coming Up With The Solution

### Example 1: a small U

Take beds at the two ends of an upper row of three, a rock between them, and three beds below, with k = 5. The upper beds start two shares of size 1. The lower left bed joins one share, now size 2. The middle bed makes it 3. The last bed has this share on its left and the other one above, and it joins them: 3 + 1 + 1 = 5. The share is full.

**Why this example?** It shows two shares that become one.

### Brute force

Try every connected shape for the first free bed. With 72 beds the number of ways is far too large.

### Optimal

The border state has a label and a size for each of the last `m` cells. A bed starts a share, joins the left one, joins the upper one, or joins both. A share that leaves the border must be full. Rename the labels in order and keep only reachable states in a hash map. We may pay for a fence between two shares that become one later, but this never beats the same plan without that fence.

## Writing The Solution

Read the input, call `fenceCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tea-estate-equal-shares-run]]

The time complexity is O(n · m · S · m), S is the number of reachable states (about 13000 for m = 6, k = 6) and the extra space is O(S).

Common mistake: adding the size twice when left and upper bed are already in one share.

**Labels plus one small number for each part solve many division problems.**
