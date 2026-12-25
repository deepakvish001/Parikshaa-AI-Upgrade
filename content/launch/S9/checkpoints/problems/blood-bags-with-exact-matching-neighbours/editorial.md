## Problem

**Build a row of the bags with exactly `m` neighbouring pairs of the same group.**

```text
Input     Output
8 4 2     1 2 2 2 1 3 1 4
3 3 1 1
```

With 8 bags and 2 matches there must be 6 blocks. In the row 1 2 2 2 1 3 1 4, group 1 owns three blocks and the spare bags of group 2 sit together.

## Understand The Problem

- Every bag must be used, with its own group count.
- A match is a pair of neighbours of one group.
- Any correct row is accepted.

> **Note:** A block is a longest run of one group. A row with `B` blocks has `n - B` matches, so the task is to make exactly `B = n - m` blocks.

## Coming Up With The Solution

### Example 1: one big group

Take counts 4 and 1 with `m = 2`, so 3 blocks. Half rounded up is 2. Group 1 owns 2 blocks and group 2 owns 1. Places 0 and 2 go to group 1, place 1 to group 2. The first block of group 1 gets 3 bags: the row is 1 1 1 2 1.

**Why this example?** One group sits exactly on the limit, so the order of placing matters.

### Brute force

Try every row place by place. This grows exponentially and only works for about ten bags.

### Optimal

Each group needs at least one block and cannot own more blocks than bags. Two blocks of a group must not touch, so it cannot own more than `ceil(B/2)`. A row exists exactly when `k <= B` and the sum of `min(c, ceil(B/2))` reaches `B`. Share out the spare blocks, fill even places and then odd places with the biggest owner first, and give each group's extra bags to its first block.

## Writing The Solution

Read the input, call `arrange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:blood-bags-with-exact-matching-run]]

The time complexity is O(n + k log k) and the extra space is O(n).

Common mistake: forgetting the half limit, or rounding it down.

**Turn an exact count of equal neighbours into an exact count of blocks.**
