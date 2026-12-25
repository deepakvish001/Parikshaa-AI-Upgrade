## Problem

**For each stretch, add up the squares of the sizes of the runs of consecutive badge numbers.**

```text
Input         Output
6 2           17
4 6 5 1 3 4   5
1 6
4 6
```

The whole first row gives the runs 1 and 3 to 6, so 1 + 16.

## Understand The Problem

- Only different numbers count, repeats add nothing.
- A link is a run of values, not of positions.
- Questions are all known in advance.

> **Note:** The score of a run of length 3 is 9, more than three single numbers.

## Coming Up With The Solution

### Example 1: a number that bridges

Add 7, then 9, then 8. After two numbers the score is 2. Number 8 joins links of size 1 and 1 into size 3, so the score becomes 2 + 9 - 1 - 1 = 9.

**Why this example?** Joining is one look at two neighbours; splitting would need to know where the run ends.

### Brute force

Sort the numbers of every stretch. With 30000 questions on 30000 scouts this is billions of steps.

### Optimal

Keep for every run its length at both of its ends. Adding number `v` reads the lengths at `v - 1` and `v + 1`, writes the sum at the two new ends and fixes the score, all in constant time. Sort the questions by the block of `l`, then by `r`. For one block the right border only grows. The left part is shorter than a block: add it, read the score, then restore the two changed cells of each addition in reverse order. Questions inside one block are covered by the left part alone.

## Writing The Solution

Read the input, call `linkScores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:badge-row-linked-number-groups-run]]

The time complexity is O((n + q) · √n) and the extra space is O(n).

Common mistake: adding a number twice because another scout wears it.

**When removal is hard, arrange the work so that you only ever undo.**
