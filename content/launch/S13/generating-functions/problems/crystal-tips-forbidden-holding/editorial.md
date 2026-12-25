## Problem

**Count ordered trees with n nodes and k leaves in which no node has exactly r children.**

```text
Input   Output
2       2
5 3 3   5
6 4 1
```

With 5 atoms and 3 tips, two atoms hold 4 atoms together. The split 3 + 1 is forbidden, so only 2 + 2 is left, in 2 shapes.

## Understand The Problem

- `n` counts the seed too.
- `k` is the exact number of tips, not a limit.
- `r` may be larger than n; then nothing is forbidden.

> **Note:** The order from left to right matters, the time of growth does not.

## Coming Up With The Solution

### Example 1: 4 atoms, 2 tips, r = 2

Two holders share 3 atoms, so they hold 1 and 2. Holding 2 is forbidden, and the answer is 0. In the formula: 2 ways without a rule, minus 2 · 1 ways with one atom that holds exactly 2, is 0.

**Why this example?** It is the smallest case where the signed sum removes everything.

### Brute force

Build tables for rows of crystals with every number of atoms and tips. This stops at a few dozen atoms.

### Optimal

Write the holding numbers of the atoms in walking order. They add up to n - 1, and of the n turns of any such row exactly one is a crystal. So count rows and divide by n. Choose the k places of the zeros. For the other n - k numbers, pick j of them to be r with sign (-1)^j; the remaining u numbers are at least 1, and C(extra + u - 1, u - 1) counts them. One table of factorials makes each step constant.

## Writing The Solution

Read the input, call `countCrystals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crystal-tips-forbidden-holding-run]]

The time complexity is O(N + sum of n) and the extra space is O(N), N is the largest n.

Common mistake: forgetting u = 0. Then all holders hold exactly r, and the term is 1 if the sum fits.

**Turning the row replaces a hard equation for trees by a simple count of rows.**
