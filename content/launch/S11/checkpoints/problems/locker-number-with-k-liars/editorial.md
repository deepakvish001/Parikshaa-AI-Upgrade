## Problem

**Count the locker numbers that make exactly k statements false, and give the smallest one.**

```text
Input    Output
10 4 1   4 1
1 3
2 8
3 5
3 5
```

With `N = 10` and `k = 1`, lockers 1, 2, 9 and 10 break exactly one statement. Locker 5 breaks two, because the same statement is given twice.

## Understand The Problem

- A statement is `t x`: at least `x`, at most `x`, or not `x`.
- `k` is the exact number of false statements, not an upper limit.
- The range can be much larger than the number of statements.

> **Note:** Equal statements count separately, so one locker can break two of them at once.

## Coming Up With The Solution

### Example 1: two statements that leave a gap

Take `N = 7`, the statements "at least 4" and "not 6", and `k = 0`. Below 4 the first statement is false. From 4 to 5 nothing is false. At 6 the second is false. At 7 nothing is false. The fitting lockers are 4, 5 and 7, so the output is `3 4`.

**Why this example?** The answer is made of separate blocks, and one blocked number cuts a block in two.

### Brute force

Try each locker and check each statement. With `N` up to 10^9 and 60000 statements that is about 6 · 10^13 checks.

### Optimal

Walk along the lockers. The number of false statements stays the same until you reach a place where some statement changes. "At least x" turns true at `x`. "At most x" turns false at `x + 1`. "Not x" turns false at `x` and true again at `x + 1`. Start with every "at least" statement false. Store each change as a pair, sort by position, and handle one block at a time: if the current count is `k`, add the block length and remember its start.

## Writing The Solution

Read the input, call `openLockers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:locker-number-with-k-liars-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Changing "at most x" at `x` instead of `x + 1`, which loses one locker at the border.

**When the range is huge but the changes are few, count blocks between changes.**
