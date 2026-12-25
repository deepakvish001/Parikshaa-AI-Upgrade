## Problem

**How do you fill a forgotten reading from the same block's earlier lines only?**

```text
Input   Output
1       5 10 10 7 7 9
5
A 10
A -
B 7
B -
B 9
```

The second line is blank and belongs to A, whose last reading is 10. The fourth belongs to B, whose last reading is 7, so it gets 7 and not the later 9.

## Understand The Problem

- The log is in time order, so "earlier" means "above".
- Only lines of the same block count.
- Nothing above in that block means the value stays `NaN`.

> **Note:** the line just above is often the wrong place to copy from.

## Coming Up With The Solution

### Example 1: two blocks taking turns

Take the log A 3, B 50, A blank, B blank. For block A the values are 3, blank, which fill to 3, 3. For block B they are 50, blank, which fill to 50, 50. Put back in log order: 3, 50, 3, 50.

**Why this example?** a fill that ignores the block would give 50 to the third line.

### Brute force

Keep a dictionary with the last written reading of each block, and walk the log once. It is correct and linear; pandas has this memory built in.

### Optimal

`ffill` copies the last present value down into the blanks. Called on a group, `df.groupby("block")["reading"].ffill()`, it does so separately for each block. The result has one value per original row with the original index, so no sorting or merging is needed. A block's blanks before its first reading have nothing to copy and stay `NaN`.

## Writing The Solution

Read the input, call `fill_readings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: calling `ffill` on the whole column, or sorting by block and returning the sorted order.

**When rows belong to different owners, fill inside the group.**
