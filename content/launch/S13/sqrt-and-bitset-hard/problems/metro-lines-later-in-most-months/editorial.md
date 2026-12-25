## Problem

**For each line, count the lines whose delay was larger in at least `t` months.**

```text
Input      Output
3 3 2      2
5 20 11    1
9 30 7     0
14 10 40
```

Two of three months are needed. Line 1 manages it against both others, line 2 against line 3, line 3 against nobody.

## Understand The Problem

- Only strictly smaller delays count.
- Both lines of a pair can beat each other, or neither.
- The months are independent lists.

> **Note:** The usual tricks for sorted points die here: with 7 months there are too many ways to choose the good ones.

## Coming Up With The Solution

### Example 1: one counter in slices

Let `t = 5` and `m = 7`. Each column starts at 8 - 5 = 3, which is 011 in binary. A column with 5 ones counts 3 + 5 = 8, so the counter runs over and a carry leaves the fours. A column with 4 ones stops at 7, which is 111, and nothing leaves.

**Why this example?** The start value turns "at least t" into one carry bit.

### Brute force

Compare all pairs in all months: 20000 · 20000 · 7 is 2.8 billion steps.

### Optimal

For a month, sort the lines by delay, largest first. The lines that are later than `x` are a prefix of this order, so its bit row grows by one bit at a time. All rows together would need too much memory, so take about a thousand lines (columns) at a time and keep a small table of rows for each month. For each `x`, add its `m` rows into three long counters, `ones`, `twos` and `fours`, by carry. Collect what runs over and count its bits.

## Writing The Solution

Read the input, call `linesBeaten`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:metro-lines-later-in-most-mont-run]]

The time complexity is O(n · m · n / 64 + n · m · log n) and the extra space is O(n · m).

Common mistake: giving equal delays different places in the order.

**Bits can also count: add rows with carries, 64 counters at a time.**
