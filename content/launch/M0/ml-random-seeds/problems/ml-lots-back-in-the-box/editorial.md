## Problem

**Draw `k` slips from a box of `n`, putting them back or not, and count the different numbers.**

```text
Input     Output
2         5 4 4 1 0 1 2
5 5 1 2   5 5 4 0 1 3 2
5 5 0 2
```

The first case puts slips back and gets 4 1 0 1 2. The 1 came twice, so there are 5 picks and 4 different numbers. The second case keeps slips out, and the 5 draws use up all 5 slips.

## Understand The Problem

- With slips kept outside, `different` is always equal to the number of picks.
- With slips put back, `k` may be larger than `n`.
- An impossible draw gives no picks at all, not a part of them.

> **Note:** Both ways are used in machine learning. A class is split into two groups without putting back. When a class is drawn again many times to see how much its average moves, the children are put back.

## Coming Up With The Solution

### Example 1: a box of three slips

The box holds 0, 1, 2 and we draw 4 times. With putting back we may get 2, 0, 2, 2: 4 picks and 2 different numbers. Without it, after three draws the box is empty and the fourth draw cannot happen, so the answer is no picks and 0.

**Why this example?** The same `n` and `k` are fine in one way and impossible in the other.

### Brute force

Keep a tick for each slip and walk over the picks. It is right, but it is a Python loop.

### Optimal

First ask whether the draw is possible: it fails only when slips stay outside **and** `k` is above `n`. Then make the one call with `replace=put_back`. `np.unique` removes repeats, and its length is the count of different numbers.

## Writing The Solution

Read the input, call `draw_slips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + k log k) and the extra space is O(n + k).

Common mistake: Leaving `replace` out. NumPy then puts slips back by itself, and a child may win two prizes. No error message comes.

**Before drawing, always ask: does it go back or not?**
