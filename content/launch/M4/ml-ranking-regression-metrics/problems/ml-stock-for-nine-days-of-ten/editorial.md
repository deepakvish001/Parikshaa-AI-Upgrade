## Problem

**Judge every stock column by its own tilted loss, by how often it was enough, and count the days whose levels are out of order.**

```text
Input       Output
1           3.000000 0.500000
4 2         1.050000 1.000000
0.50 0.90   1
20 25 40
35 30 45
50 40 60
28 32 30
```

For the target 0.50 a litre costs the same on both sides, so the misses 5, 5, 10, 4 give 12, and 3 a day. For 0.90 nothing was short, and 42 spare litres cost only 0.1 each.

## Understand The Problem

- `truth` needs the shape `(n, 1)` to meet every column of its own row.
- The multiplier belongs to the column, the side to the single gap.
- Equal numbers are fine: enough stock, and no contradiction.

> **Note:** Compare the share of days with the target. A column for 0.90 that is enough on 60 percent of the days promises too much.

## Coming Up With The Solution

### Example 1: a flower stall

Target 0.8, sales 10 and 20, level 15 on both days. Day 1 has 5 left over at 0.2 each: 1. Day 2 is 5 short at 0.8 each: 4. The mean loss is 2.5 and the level is enough on half of the days.

**Why this example?** The same gap of 5 costs four times as much on the short side.

### Brute force

Work out each loss in a loop and compare all pairs of targets on each day. With 20 targets that is 400 checks a day, almost all of them needless.

### Optimal

One table of gaps gives the losses and the coverage. For the contradictions, put the columns in the order of rising target. If no level is below its left neighbour, the whole row rises, so neighbours are enough. Ask for each row whether any neighbour pair falls, then count the rows.

## Writing The Solution

Read the input, call `stock_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · q) and the extra space is O(n · q).

Common mistake: Comparing the columns as they came. The targets are in no fixed order, so good days look broken and broken days pass.

**The tilt decides what a miss costs, and the tilt is the target.**
