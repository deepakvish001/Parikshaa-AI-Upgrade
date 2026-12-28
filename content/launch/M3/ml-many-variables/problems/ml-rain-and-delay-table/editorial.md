## Problem

**Turn one table of day counts into the joint table, the two lists of shares, and the shares of delay inside each rain level.**

```text
Input   Output
1       0.300000 0.150000 0.050000
2 3     0.100000 0.200000 0.200000
6 3 1   0.500000 0.500000
2 4 4   0.400000 0.350000 0.250000
        0.600000 0.300000 0.100000
        0.200000 0.400000 0.400000
```

The table holds 20 days, so 6 days become 0.3 of the whole. Inside row 1 there are only 10 days, so the same 6 days become 0.6.

## Understand The Problem

- The joint table adds up to 1 over all cells.
- In the last table each row that was seen adds up to 1 on its own.
- A row without days has no group to divide by, so the rule sets it to 0.

> **Note:** Delay given rain is not rain given delay. The first divides by rows, the second by columns.

## Coming Up With The Solution

### Example 1: a week at a small stop

Counts are 1, 2 for a dry day and 3, 1 for a wet day. The total is 7. The joint cell of a wet, on-time day is 3/7, about 0.43. The wet row holds 4 days, so given a wet day it is 3/4 = 0.75.

**Why this example?** The same 3 days give two different answers, which shows that the question sits in the number below.

### Brute force

For every cell, walk through the whole table and count the days of its group. With 30,000 cells that is 900 million steps.

### Optimal

One division by the grand total gives the joint table. Adding it across the columns gives the row shares, and down the rows the column shares. For the last table, keep the row totals as a column, swap each 0 for a 1 and divide the counts.

## Writing The Solution

Read the input, call `rain_tables`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r c) and the extra space is O(r c).

Common mistake: On a square table the row totals without that extra axis still fit, but they are matched with the columns. No error appears and the numbers are wrong.

**First ask "out of which days?", then divide.**
