## Problem

**Cut the hours into at most `k` blocks of at least `g` hours so that the heaviest block is as light as possible.**

```text
Input         Output
6 3 2         8
2 2 7 1 3 3
```

With size 8 the blocks of sample 1 need 4, 8 and 6 litres. With size 7 the hour that needs 7 litres has no neighbour that fits with it.

## Understand The Problem

- Blocks are runs of hours in their given order.
- Every block has at least `g` hours.
- Fewer than `k` cylinders is fine.

> **Note:** A longer block is not always better, because it changes where all later blocks can start.

## Coming Up With The Solution

### Example 1: a heavy last hour

Take `1 1 1 1 9` with `k = 2`, `g = 2` and size 11. Filling the first cylinder as far as possible takes all the small hours and leaves only hour 5, which is too short. Stopping after hour 3 gives blocks of 3 and 10 litres, and both fit.

**Why this example?** It shows that the earlier block sometimes has to stop early.

### Brute force

A table over hours and number of cylinders is correct, but it needs `n · n · k` steps.

### Optimal

If size `S` works, any larger size works, so binary search on it. For a fixed `S`, let `used[end]` be the fewest blocks that cover exactly the first `end` hours. The previous change `start` must satisfy `start ≤ end - g` and the sum after `start` must be at most `S`. As `end` grows, both limits only move right, so a deque gives the smallest `used[start]` in constant time on average. The size works if `used[n] ≤ k`.

## Writing The Solution

Read the input, call `smallestCylinder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:oxygen-cylinders-for-night-shi-run]]

The time complexity is O(n log S), S is the total need and the extra space is O(n).

Common mistake: filling each cylinder greedily, or allowing only blocks shorter than `2g`. Splitting a long block costs one more cylinder.

**When a greedy breaks because of a minimum length, replace it with a window minimum inside the binary search.**
