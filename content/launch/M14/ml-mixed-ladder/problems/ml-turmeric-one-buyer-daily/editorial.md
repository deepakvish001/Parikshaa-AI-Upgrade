## Problem

**Find the best expected money from selling sacks to one random buyer a day, and the first day's line between selling and refusing.**

```text
Input       Output
2           22.666667 18.000000
3 1 2 2 5   8.000000 2.000000
30 10 20
2 2 1 1 3
4 8
```

On the last day a kept sack is worth only 3, so any price is taken and the day gives 20 on average. A day earlier, refusing is worth 18, and only 20 and 30 beat it.

## Understand The Problem

- The line is a difference of two worths, so it can lie between two prices of the list.
- A sold sack saves its fee from the same night on.
- One buyer takes one sack, so extra sacks wait for later days.

> **Note:** More days push the line up, more sacks push it down, and a higher fee pushes it down too.

## Coming Up With The Solution

### Example 1: a last-day sale

Prices 4 and 12, two sacks, one day, fee 1, mill 6. Refusing leaves 2 · 6 - 2 = 10. Selling leaves the price + 6 - 1. The line is 10 - 5 = 5. Price 4 is refused and gives 10, price 12 gives 17. The average is 13.5.

**Why this example?** Here a price above zero is refused, although it saves a night's fee.

### Brute force

Go back day by day and try every price for every sack count. With 3000 days, 3000 sacks and 5000 prices this is 45 billion steps.

### Optimal

For each sack count, the day is worth refusing plus the average of the part of the price above the line. Sort the prices once and keep the sums from the right. One search finds how many prices lie above the line, and the sum gives their total. NumPy searches all sack counts in one call, so a day costs a few array steps. The line of the last round, which is day 1, is the second answer.

## Writing The Solution

Read the input, call `sell_or_wait`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k log k + sacks · days · log k) and the extra space is O(sacks + k).

Common mistake: Putting the average price against the line. The farmer hears the price first, so the average must be taken after the choice, not before.

**The value of one more thing, not the value of all of them, decides whether to let one go.**
