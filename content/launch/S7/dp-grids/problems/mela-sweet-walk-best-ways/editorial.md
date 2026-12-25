## Problem

**Find the largest number of sweets and the number of walks that reach it.**

```text
Input   Output
2 3     7 1
1 2 0
3 2 1
```

There are three walks: they collect 4, 6 and 7 sweets. Only one reaches 7, so the answer is `7 1`.

## Understand The Problem

- A walk moves only right or down, so it always has `n + m - 1` stalls.
- The first number is a total of sweets, the second is a number of walks.
- The second number is taken modulo `1000000007`; the total is small and is not.

> **Note:** Two walks with the same total are still two walks. The count must keep all of them.

## Coming Up With The Solution

### Example 1: a tie in the middle of the ground

Take the rows `0 2` and `2 0`. The top stall has total 0 by one walk. The stall to its right and the stall below both have total 2 by one walk. The last stall sees two equal sides, so its total is 2 and its count is 1 + 1 = 2.

**Why this example?** Both sides give the same total, so this is where the two counts must be added. A program that keeps only one side prints 1.

### Brute force

Follow every walk and add up its sweets. A ground of 300 by 300 has far more walks than any computer can visit, so this is hopeless.

### Optimal

The best walk to a stall is a best walk to the stall above or on the left, plus this stall. So take the larger of the two totals. The walks with that total are exactly the walks of the sides that reach it: copy one count, or add both on a tie. A new row only needs the row before it, so one array of totals and one of counts are enough.

## Writing The Solution

Read the input, call `bestWalks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-sweet-walk-best-ways-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: adding the counts of both sides every time, even when one side has a smaller total.

**A best value and its number of ways travel together, and ties add up.**
