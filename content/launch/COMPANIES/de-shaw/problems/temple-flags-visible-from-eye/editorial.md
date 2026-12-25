## Problem

**Count the flags that are higher than the eye and all flags before them, from a given pole, while heights change.**

```text
Input             Output
8 3               3
5 2 6 3 6 9 1 4   2
2 2 1
1 3 1
2 1 5
```

From pole 2 the eye at 1 sees 2, then 6, then 9. After pole 3 drops, from pole 1 the eye at 5 sees 6 on pole 5 and 9, so the answers are 3 and 2.

## Understand The Problem

- Only flags from pole `l` onward matter.
- A flag equal to the eye or to an earlier flag is hidden.
- Events of type 1 change one height for good.

> **Note:** Each question has its own start and its own eye height, so nothing can be prepared once for all.

## Coming Up With The Solution

### Example 1: a tall flag hides a block

Take heights 9, 1, 2, 3 and ask from pole 1 with eye 0: only 9 is seen. Ask from pole 2 with eye 0: flags 1, 2 and 3 are all seen, so the answer is 3.

**Why this example?** The same block gives very different counts for different starting points, which shows why a count alone cannot be stored per range.

### Brute force

Walk from pole `l` to the end for every question. That is up to 20 billion steps at the limits.

### Optimal

In a segment tree keep each block's highest flag and `seen`, the number visible inside it from height 0. To count a block with eye `e`: if its highest is not above `e`, it gives 0. If the left half's highest is not above `e`, go to the right half. Otherwise go left, and the right half gives `seen[node] - seen[left]`, because it is already hidden only by the left half's top. So one path is walked, O(log n). Joining two children uses the same walk. A question covers poles `l` to `n` with O(log n) blocks, taken left to right, raising the eye to each block's highest.

## Writing The Solution

Read the input, call `countSeen`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:temple-flags-visible-from-eye-run]]

The time complexity is O((n + q) log² n) and the extra space is O(n).

Common mistake: adding the two halves' counts, or forgetting that the right half depends on the left.

**Store the answer for the right half as a difference, and one side of the recursion disappears.**
