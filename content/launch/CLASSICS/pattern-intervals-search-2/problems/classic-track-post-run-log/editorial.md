## Problem

**Write a sorted list of different integers as the shortest list of runs.**

```text
Input           Output
6               3
3 4 5 8 10 11   3..5
                8
                10..11
```

The posts 3, 4, 5 each differ by 1, so they are `3..5`. Post 8 has no neighbour in the list. The posts 10 and 11 are `10..11`. That gives 3 runs.

## Understand The Problem

- The list is already sorted and has no repeats.
- A run must be as long as possible, so two runs never touch.
- A run of two numbers is also written with `..`.
- With `n = 0` the answer is just `0`.

> **Note:** The numbers use the whole 32-bit range, so the step `posts[i] + 1` must be done carefully.

## Coming Up With The Solution

### Example 1: negative numbers and a lone tail

Take the posts -4, -3, 1, 6, 7, 8, 20. Start at -4. The next number is -3, one more, so go on. After -3 comes 1, so write `-4..-3`. The number 1 is alone. Then 6, 7, 8 become `6..8`. The last number 20 is written when the list ends. The log has 4 runs.

**Why this example?** It has a run below zero, a lone number in the middle and a lone number at the very end, which is easy to lose.

### Brute force

For every number, search the whole list for the number before it to know whether a run starts there, and for the number after it to know whether it ends there. With 50000 posts this is billions of comparisons.

### Optimal

Because the list is sorted, a run is a block of neighbours. Keep the index `start` of the current block. At index `i`, the block ends if `i` is the last index or if `posts[i + 1]` is not `posts[i] + 1`. Then write one number when `start == i`, else `first..last`, and set `start = i + 1`. Every number is looked at once.

## Writing The Solution

Read the input, call `shortLog`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-track-post-run-log-run]]

The time complexity is O(n) and the extra space is O(1) besides the answer.

Common mistake: writing `posts[i + 1] - posts[i] > 1` with 32-bit integers. A gap larger than 2147483647 turns negative and two far runs are glued together.

**In a sorted list, a run ends exactly where the next number is not one more.**
