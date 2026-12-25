## Problem

**For hidden ranges, count the joinable pairs of rods inside and add their lengths.**

```text
Input       Output
5 3         6 10
5 2 4 4 6   3 4
0 4         2 2
0 2
2 4
```

The row `5 2 4 4 6` has six wires, including a long one from the first to the last rod.

## Understand The Problem

- Whether a wire is possible depends only on the rods between its ends.
- So cutting the row to a range never creates a new wire.
- The answer of one question decides the next one.

> **Note:** Because the questions are hidden, they cannot be sorted and answered together.

## Coming Up With The Solution

### Example 1: A short row

For heights `3 1 2`, the wires are 1-2, 2-3 and 1-3, with total length 4.

**Why this example?** Rod 2 is shorter than both ends, so the long wire exists.

### Brute force

Running through the range for each question costs about `n · q`, which is `1.6 · 10^9`.

### Optimal

Keep a stack of falling heights. A new rod joins every shorter rod it removes and then the next one on the stack; an equal rod is removed too. This gives fewer than `2n` wires. A wire is inside `[l, r]` when its right end is in the range and its left end is at least `l`. Build a segment tree over right ends whose nodes keep sorted left ends and prefix sums of lengths, and binary search in `O(log n)` nodes.

## Writing The Solution

Read the input, call `wireQueries`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bench-rods-level-wire-queries-run]]

The time complexity is O((n + q log n) log n) and the extra space is O(n log n).

Common mistake: Handling equal heights like shorter ones, which lets a wire pass an equal rod.

**First count how many good pairs can exist at all.**
