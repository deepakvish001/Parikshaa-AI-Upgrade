## Problem

**For each plan, find the farthest house that a generator starting at house l can feed completely.**

```text
Input       Output
5 5         2
4 2 3 5 1   1
2 1 6       4
2 2 1       5
1 4 1
2 2 6
2 5 9
```

Each plan subtracts needs from its own units in street order and stops at the first house that does not fit.

## Understand The Problem

- The generator starts at house `l`, not at house 1.
- Zero needs cost nothing, so such houses after an exact fit are also fed.
- A plan changes nothing; only messages of type 1 change needs.

> **Note:** The total need can be 10^14, so 64-bit integers are needed.

## Coming Up With The Solution

### Example 1: a zero after an exact fit

Needs are 2, 4, 1, 0, 3. A generator at house 2 has 5 units. House 2 takes 4 and leaves 1. House 3 takes 1 and leaves 0. House 4 needs 0 and is fed. House 5 needs 3, so the answer is 4.

**Why this example?** It checks that we take the largest possible house, not the first one where the units run out.

### Brute force

Walk from house l and subtract. A long walk per plan gives up to 10^10 steps.

### Optimal

Feeding houses l..r costs prefix(r) minus prefix(l-1). So we need the largest r with prefix(r) at most prefix(l-1) + s. Needs are never negative, so such r form a block from the start. In a binary indexed tree, the entry at position at+step (step a power of two, tried from large to small) holds the sum of the next step houses. If it fits in what is left of the target, move there and subtract it. After step 1, the position is the answer. It is never below l-1, because prefix(l-1) itself fits.

## Writing The Solution

Read the input, call `farthestHouse`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:generator-units-reach-how-far-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: stopping at the first house where the total reaches s. Houses with zero need after it are still fed.

**A binary indexed tree can search for a prefix directly, with one walk down.**
