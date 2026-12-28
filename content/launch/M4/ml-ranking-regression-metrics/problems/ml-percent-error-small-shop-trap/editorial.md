## Problem

**Give each shop its mean percent miss, the days without a percent, and its whole miss as a percent of its whole sale.**

```text
Input            Output
1                41.666667 1 28.571429
2 4              4.583333 0 3.000000
5 10 0 20
100 200 150 50
10 10 0 25
105 200 155 55
```

Shop 1 sold 5 and was guessed 10, a miss of 100 percent, and that one day lifts its MAPE to 41.67. The same 5 packets are 5 percent for shop 2 on its first day.

## Understand The Problem

- Rows are shops, so every sum runs along the columns, `axis=1`.
- A true sale of 0 leaves the MAPE, but stays in the WAPE.
- The mean is taken over the days that are kept, not over all days.

> **Note:** Always report the days left out. A MAPE made from 3 days of 30 says little.

## Coming Up With The Solution

### Example 1: a tea stall

True sales 2, 0, 50, 48 and guesses 4, 6, 50, 42. The percents are 100, none, 0 and 12.5, so the MAPE is 112.5 / 3 = 37.5 with one day left out. The misses are 2, 6, 0, 6, together 14 of 100 packets, so the WAPE is 14.

**Why this example?** The smallest day decides the MAPE, although it missed only 2 packets.

### Brute force

Go over each shop and each day with an `if` for the zeros. The 40,000 values are few, but the loop does one small step at a time.

### Optimal

Build one table of misses and one table that marks days with a sale. Divide only at the marked places, with 0 elsewhere, so no division by 0 ever happens. Row sums give the percents, the days kept and both totals. Shops without any kept day get -1 at the end.

## Writing The Solution

Read the input, call `percent_errors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s · d) and the extra space is O(s · d).

Common mistake: Leaving the zero days out of the WAPE as well. Then 50 packets sent to a closed shop count as no miss at all.

**A percent is only as steady as the number below the line.**
