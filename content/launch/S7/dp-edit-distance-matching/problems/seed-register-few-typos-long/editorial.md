## Problem

**Find the edit count between two very long copies if it is at most `k`.**

```text
Input         Output
basmatirice   3
basmtirizes
5
```

`basmatirice` needs one removal, one change and one addition to become `basmtirizes`, so the answer is 3, which is within 5.

## Understand The Problem

- An edit is one changed, added or removed letter.
- `k` is small but the copies are long.
- Print `-1` above the limit.

> **Note:** If the lengths differ by more than `k`, the answer is `-1` at once.

## Coming Up With The Solution

### Example 1: sliding over equal letters

Take `abcd` and `abxcd`. With 0 edits the match slides over `ab` and stops. With 1 edit, an added `x` moves to the next diagonal, and then `cd` slides to the end. So the answer is 1.

**Why this example?** Most of the work is free sliding; only the slips cost a round.

### Brute force

Fill the table of all prefix pairs. With 100000 letters on each side that is 10 billion cells.

### Optimal

Cells with the same `i − j` form a diagonal. Along it the cost never falls, so for each number of edits keep only the furthest `i`. A new round takes the best of change, remove and add from the last round, then moves on while letters are equal. There are `k` rounds and about `2k` diagonals, and each diagonal only moves forward.

## Writing The Solution

Read the input, call `fixesWithin`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:seed-register-few-typos-long-run]]

The time complexity is O(n · k + k^2) and the extra space is O(k).

Common mistake: keeping the full table, or comparing places one to one.

**When the answer is small, index the work by the answer, not by both lengths.**
