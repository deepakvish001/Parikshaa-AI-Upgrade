## Problem

**Choose batches whose sizes can be lined up so that each divides the next, with the largest total.**

```text
Input        Output
5            15
3 10 6 5 3
```

3, 3 and 6 fit together for 12 bricks. 5 and 10 fit together for 15, which is larger. No set can mix the two.

## Understand The Problem

- The order of the input does not matter.
- Equal batches may all be used.
- The score is the total bricks, not the number of batches.

> **Note:** A single batch is already a valid pallet.

## Coming Up With The Solution

### Example 1: many small copies against one big batch

Take 2, 4, 4, 9. Value 2 gives 2. Value 4 appears twice and follows 2, giving 2 + 8 = 10. Value 9 stands alone with 9. The answer is 10.

**Why this example?** The biggest single batch, 9, loses to a chain of smaller ones.

### Brute force

Try every set of batches and test divisibility after sorting. The number of sets doubles with each batch.

### Optimal

After sorting, a chain only needs each neighbour pair to divide. Sizes are small, so keep one number per size: the best total of a pallet whose largest batch has that size. Visit sizes upwards, add the size times its count, then offer this total to every multiple. All the multiples together cost about V log V steps.

## Writing The Solution

Read the input, call `mostBricks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:brick-batches-that-divide-in-a-run]]

The time complexity is O(n + V log V), V is the largest size and the extra space is O(V).

Common mistake: comparing every pair of batches, which is 10 billion checks here.

**When values are small, walk over multiples instead of over pairs.**
