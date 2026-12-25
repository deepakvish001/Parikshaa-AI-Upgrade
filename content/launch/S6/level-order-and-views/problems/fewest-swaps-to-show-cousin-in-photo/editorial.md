## Problem

**Find the fewest swaps that leave x as the rightmost of its generation.**

```text
Input                                    Output
16                                       2
1 2 3 4 5 -1 -1 6 7 10 -1 8 -1 9 -1 11
8
```

Going up from 8: at 6 there is no other child. At 4 the child 7 has a child, so swap. At 2 the branch of 5 reaches the row, so swap. At 1 the branch of 3 is too short.

## Understand The Problem

- A swap flips the two children of one person with their whole branches.
- x stays in the same generation whatever is swapped.
- Only people in the row of x matter.

> **Note:** Anyone in the row of x branches off from the line to x at some ancestor of x.

## Coming Up With The Solution

### Example 1: a cousin in the same row

Take `1 2 3 4 -1 -1 5` and x = 4. At 2, x is the left child and there is no other child, so nothing to do. At 1, x is on the left and the branch of 3 reaches the row of 4. One swap at 1 is enough, so the answer is 1.

**Why this example?** One ancestor needs a swap and the other does not.

### Brute force

Try every possible set of swaps on the ancestors of x, rebuild the row and check who is rightmost. The number of sets doubles with each ancestor, so it works only for tiny trees.

### Optimal

A person to the right of x shares a top part of the line with x, then goes another way. At that ancestor, swapping puts the whole other side left of x. So check each ancestor alone. If x is on the right there, fine. If x is on the left and the other child branch is tall enough to reach the row of x, swap. Compute all heights bottom up first.

## Writing The Solution

Read the input, call `minSwaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-swaps-to-show-cousin-in-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: swapping every time x is on the left, even when the other side is too short to matter.

**Each ancestor decides on its own, using the height of the other branch.**
